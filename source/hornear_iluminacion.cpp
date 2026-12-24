// Trazado offline para el atlas de irradiancia. Unidades métricas y RGB lineal.
#include <algorithm>
#include <array>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <stdexcept>
#include <vector>

namespace {
#ifdef LADO_DETALLE
constexpr int lado = LADO_DETALLE, salto = 1;
#else
constexpr int lado = 3072, salto = 4;
#endif
constexpr int atlas = lado / salto, azimuts = 20;
constexpr int centroSonda(int i) { return i * salto + (salto - 1) / 2; }
constexpr int celdas = lado * lado, sondas = atlas * atlas;
constexpr float paso = 2., alturaSonda = 2.1, pi = 3.14159265f;
constexpr float rangoRebote = 1.35f;
using RGB = std::array<float, 3>;

struct Volumen {
    float cima;
    RGB color;
};
struct Sol {
    float x, y, z;
    RGB potencia, cielo;
};
constexpr Sol soles[] = {
    {-.5156f, .7646f, .3869f, {4.02f, 3.28f, 2.40f}, {1.10f, 1.32f, 1.64f}},
    {.1279f, .4775f, -.8698f, {2.48f, .872f, .248f}, {.46f, .58f, .94f}},
};
constexpr RGB sueloColor[] = {
    {.176f, .205f, .153f}, {.105f, .200f, .076f}, {.304f, .278f, .227f}, {.113f, .109f, .106f},
};
// Las muestras rasantes distinguen el reflejo en ambos lados de una calle.
const std::array<float, 6> angulos = {-1.15f, -.37f, .11f, .38f, .79f, 1.62f};
constexpr std::array<float, 6> pesoRebote = {.14f, .21f, .25f, .21f, .13f, .06f};
constexpr std::array<float, 6> pesoCielo = {0., 0., .11f, .24f, .35f, .30f};
constexpr RGB pesosLuz = {.2126f, .7152f, .0722f};
constexpr RGB cieloRasanteTarde = {.61f, .23f, .09f};

struct Cruce {
    int x, z, previoX, previoZ;
    float distancia;
};
struct Direccion {
    float x, z;
    std::vector<Cruce> pasos;
};
struct Muestra {
    std::array<RGB, 2> luz = {};
    std::array<float, 2> elevacion = {};
    float oclusion = 0., cercoX = 0., cercoZ = 0.;
};
struct Mundo {
    std::vector<float> terreno, techo;
    std::vector<int32_t> huella;
    std::vector<uint8_t> suelo, copa;
    std::vector<Volumen> volumenes;
    std::array<std::vector<float>, 2> horizonte;
};

template<typename T>
void leer(std::ifstream& f, std::vector<T>& datos, size_t n) {
    datos.resize(n);
    if (!f.read(reinterpret_cast<char*>(datos.data()), n * sizeof(T))) {
        throw std::runtime_error("Escena incompleta");
    }
}

auto cargar(const char* ruta) {
    Mundo m;
    std::ifstream f(ruta, std::ios::binary | std::ios::ate);
    auto bytes = f.tellg();
    f.seekg(0);
    leer(f, m.terreno, celdas);
    leer(f, m.huella, celdas);
    leer(f, m.suelo, celdas);
    leer(f, m.copa, celdas);
    leer(f, m.volumenes, (bytes - std::streamoff(10 * celdas)) / sizeof(Volumen));
    m.techo.resize(celdas);
    for (int k = 0; k < celdas; ++k) {
        m.techo[k] = m.huella[k] ? std::max(m.volumenes[m.huella[k]].cima, m.terreno[k] + .35f) : m.terreno[k];
    }
    return m;
}

void calcularHorizonte(Mundo& m, int hora) {
    auto& horizonte = m.horizonte[hora];
    const auto sol = soles[hora];
    const float largo = std::hypot(sol.x, sol.z), pendiente = sol.y / largo;
    std::vector<std::array<int, 2>> desplazamientos;
    std::vector<float> alturas;
    for (float distancia = 2.05f; distancia <= 122.f; distancia += distancia < 28.f ? 1.6f : 3.8f) {
        int dx = std::lround(distancia * sol.x / (largo * paso));
        int dz = std::lround(distancia * sol.z / (largo * paso));
        if (!desplazamientos.empty() && desplazamientos.back() == std::array{dx, dz}) continue;
        desplazamientos.push_back({dx, dz});
        alturas.push_back(paso * std::hypot(dx, dz) * pendiente);
    }
    horizonte.resize(celdas);
    #pragma omp parallel for
    for (int z = 0; z < lado; ++z) {
        for (int x = 0; x < lado; ++x) {
            float h = -1e4f;
            for (size_t j = 0; j < desplazamientos.size(); ++j) {
                auto [dx, dz] = desplazamientos[j];
                int a = x + dx, b = z + dz;
                if (a >= 0 && a < lado && b >= 0 && b < lado) {
                    h = std::max(h, m.techo[b * lado + a] - alturas[j]);
                }
            }
            horizonte[z * lado + x] = h;
        }
    }
}

auto rayos() {
    std::array<Direccion, azimuts> rayos;
    for (int a = 0; a < azimuts; ++a) {
        float angulo = (a + .438f) * (2.f * pi / azimuts);
        float x = std::cos(angulo), z = std::sin(angulo);
        auto& r = rayos[a];
        r.x = x;
        r.z = z;
        float dX = paso / std::abs(x), dZ = paso / std::abs(z);
        float tx = dX * .5f, tz = dZ * .5f;
        int dx = x >= 0. ? 1 : -1, dz = z >= 0. ? 1 : -1;
        int ix = 0, iz = 0;
        while (std::min(tx, tz) < 54.f) {
            int previoX = ix, previoZ = iz;
            if (tx < tz) {
                ix += dx;
                r.pasos.push_back({ix, iz, previoX, previoZ, tx});
                tx += dX;
            } else {
                iz += dz;
                r.pasos.push_back({ix, iz, previoX, previoZ, tz});
                tz += dZ;
            }
        }
    }
    return rayos;
}

inline float limitar(float x) { return std::clamp(x, 0.f, 1.f); }

Muestra trazar(const Mundo& m, const std::array<Direccion, azimuts>& direcciones,
               const std::vector<Muestra>& primera, int x, int z, bool recopilarCielo) {
    Muestra s;
    const int k = z * lado + x;
    const float inicio = m.terreno[k] + alturaSonda;
    for (const auto& r : direcciones) {
        for (size_t a = 0; a < angulos.size(); ++a) {
            const float inclinacion = angulos[a];
            const float vertical = inclinacion / std::sqrt(1.f + inclinacion * inclinacion);
            float follaje = 0.;
            for (const auto& p : r.pasos) {
                int u = x + p.x, v = z + p.z;
                if (u < 0 || u >= lado || v < 0 || v >= lado) break;
                const int cerca = v * lado + u;
                const float y = inicio + inclinacion * p.distancia;
                const int id = m.huella[cerca];
                const bool terreno = y <= m.terreno[cerca];
                const bool muro = !terreno && y <= m.techo[cerca] && id;
                if (!terreno && !muro) {
                    // Las copas son porosas y solo quitan una fracción de cielo.
                    if (recopilarCielo && a >= 2 && m.copa[cerca]) {
                        const float h = m.copa[cerca] * .25f, cota = y - m.terreno[cerca];
                        if (cota > h * .52f && cota < h) {
                            follaje = std::max(follaje, .22f * (1.f - p.distancia / 65.f));
                        }
                    }
                    continue;
                }
                const int px = x + p.previoX, pz = z + p.previoZ;
                const int previo = pz * lado + px;
                const bool azotea = muro && m.huella[previo] == id;
                const bool pared = muro && !azotea;
                const float nx = -.70f * r.x - .30f * (p.x - p.previoX);
                const float nz = -.70f * r.z - .30f * (p.z - p.previoZ);
                const int borde = pared ? previo : cerca;
                const float altura = terreno ? m.terreno[cerca] + .15f : y + .45f;
                const RGB blanco = {.23f, .216f, .196f};
                const RGB& color = pared ? m.volumenes[id].color : azotea ? blanco : sueloColor[m.suelo[cerca]];
                const float peso = pesoRebote[a] * (1.f - .63f * p.distancia / 54.f) / azimuts;
                const Muestra* lateral = primera.empty() ? nullptr : &primera[(pz / salto) * atlas + px / salto];
                for (int hora = 0; hora < 2; ++hora) {
                    const auto sol = soles[hora];
                    const float nd = pared ? std::max(0.f, nx * sol.x + nz * sol.z) : sol.y;
                    const float horizonte = altura - m.horizonte[hora][borde];
                    const float visible = limitar(.51f + horizonte * .29f);
                    const float cielo = pared ? .38f : .73f;
                    // El resplandor difuso de un cielo crepuscular abarca más
                    // ángulo que el disco solar y aún llega a un muro que
                    // perdió sol directo. Una manzana cerrada lo atenúa.
                    const float rasante = hora == 1 && !lateral
                        ? (pared ? .42f + .56f * nd : .30f) * limitar(.72f + .052f * horizonte)
                        : 0.f;
                    for (int c = 0; c < 3; ++c) {
                        const float incidencia = lateral ? lateral->luz[hora][c] * .79f :
                            sol.cielo[c] * cielo + sol.potencia[c] * nd * visible + cieloRasanteTarde[c] * rasante;
                        const float entrada = peso * color[c] * incidencia;
                        s.luz[hora][c] += entrada;
                        s.elevacion[hora] += entrada * pesosLuz[c] * vertical;
                    }
                }
                if (recopilarCielo && a >= 2) {
                    follaje = std::max(follaje, 1.f - .4f * p.distancia / 54.f);
                }
                break;
            }
            const float tapado = follaje * pesoCielo[a] / azimuts;
            s.oclusion += tapado;
            s.cercoX += tapado * r.x;
            s.cercoZ += tapado * r.z;
        }
    }
    return s;
}

auto buscarExterior(const Mundo& m) {
    std::vector<int> exterior(sondas, -1);
    int desplazadas = 0, interiores = 0;
    for (int j = 0; j < atlas; ++j) {
        for (int i = 0; i < atlas; ++i) {
            const int k = j * atlas + i, x = centroSonda(i), z = centroSonda(j);
            const int centro = z * lado + x;
            if (!m.huella[centro] || m.techo[centro] - m.terreno[centro] <= alturaSonda) {
                exterior[k] = centro;
                continue;
            }
            // Una sonda detrás de una pared se mueve al aire libre más próximo.
            // Buscar en la retícula de 2 m conserva pasajes que no contienen
            // un centro del atlas y evita importar el color de otra cuadra.
            float mejor = 16.5f;
            for (int v = std::max(0, z - 4); v < std::min(lado, z + 5); ++v) {
                for (int u = std::max(0, x - 4); u < std::min(lado, x + 5); ++u) {
                    const int vecino = v * lado + u;
                    if (m.huella[vecino]) continue;
                    const float desnivel = m.terreno[vecino] - m.terreno[centro];
                    const float d = (u - x)*(u - x) + (v - z)*(v - z) + .045f*desnivel*desnivel;
                    if (d < mejor) {
                        exterior[k] = vecino;
                        mejor = d;
                    }
                }
            }
            if (exterior[k] < 0) ++interiores;
            else ++desplazadas;
        }
    }
    std::cerr << desplazadas << " sondas reubicadas, " << interiores << " interiores sin muestra\n";
    return exterior;
}

auto calcular(const Mundo& m, const std::array<Direccion, azimuts>& r, const std::vector<int>& exterior,
              const std::vector<Muestra>& primera) {
    std::vector<Muestra> luz(sondas);
    #pragma omp parallel for schedule(dynamic, 256)
    for (int k = 0; k < sondas; ++k) {
        const int c = exterior[k];
        if (c >= 0) luz[k] = trazar(m, r, primera, c % lado, c / lado, primera.empty());
    }
    return luz;
}

uint8_t byte(float x) { return std::lround(limitar(x) * 255.f); }

void escribir(const char* destino, const Mundo& m, const std::vector<int>& exterior,
              const std::vector<Muestra>& primera, const std::vector<Muestra>& segunda) {
    std::ofstream f(destino, std::ios::binary);
    std::vector<std::array<uint8_t, 4>> datos(sondas);
    double total1 = 0., total2 = 0.;
    for (int capa = 0; capa < 3; ++capa) {
        for (int z = 0; z < atlas; ++z) {
            for (int x = 0; x < atlas; ++x) {
                const int k = z * atlas + x;
                const Muestra& a = primera[k], &b = segunda[k];
                if (capa < 2) {
                    float luminancia = 0.;
                    for (int c = 0; c < 3; ++c) {
                        const float luz = a.luz[capa][c] + b.luz[capa][c];
                        datos[k][c] = byte(luz / rangoRebote);
                        luminancia += luz * pesosLuz[c];
                        total1 += a.luz[capa][c];
                        total2 += b.luz[capa][c];
                    }
                    const float vertical = (a.elevacion[capa] + b.elevacion[capa]) / std::max(luminancia, .001f);
                    datos[k][3] = byte(.5f + .5f * vertical);
                } else {
                    const float altura = m.terreno[centroSonda(z) * lado + centroSonda(x)];
                    datos[k] = {byte(.5f + .88f * a.cercoX), byte(.5f + .88f * a.cercoZ),
                                byte((altura + 5.f - .75f * std::max(0.f, altura - 75.f)) / 255.f), byte(exterior[k] < 0 ? 0.f : .2f + .8f * a.oclusion)};
                }
            }
        }
        f.write(reinterpret_cast<const char*>(datos.data()), datos.size() * sizeof(datos.front()));
    }
    std::cerr << std::fixed << std::setprecision(2) << "Rebote 2 / rebote 1: " << 100 * total2 / total1 << "%\n";
}
}

int main(int argc, char** argv) {
    if (argc != 3) return EXIT_FAILURE;
    auto m = cargar(argv[1]);
    auto dirs = rayos();
    calcularHorizonte(m, 0);
    calcularHorizonte(m, 1);
    auto exterior = buscarExterior(m);
    std::cerr << "Sondas: primer rebote y cielo visible\n";
    auto primera = calcular(m, dirs, exterior, {});
    std::cerr << "Sondas: segundo rebote\n";
    auto segunda = calcular(m, dirs, exterior, primera);
    escribir(argv[2], m, exterior, primera, segunda);
}
