"""Gera o monograma S da Samuel Ateliê como um traço caligráfico de espessura variável.

Linha central: pontos (x, y, largura) ligados por uma spline Catmull-Rom.
O contorno é a linha central deslocada metade da largura para cada lado,
com pontas arredondadas. Saída: um único <path> preenchido + a gota.

Uso: python3 logos/make_monogram.py > logos/iterations/iteration-N.svg
"""
import math
import sys

# (x, y, largura) da pá de cima (ponta arredondada) até a ponta da pá de baixo.
PTS = [
    (122, 52, 21), (115, 39, 15), (103, 23, 6), (82, 13, 5), (58, 15, 5.5),
    (41, 30, 7), (39, 50, 12), (54, 66, 19), (84, 80, 21), (116, 96, 15),
    (137, 118, 8), (126, 138, 5.5), (98, 144, 5), (60, 141, 5.5), (34, 135, 9),
    (19, 125, 15), (22, 112, 21), (40, 105, 20), (64, 102, 10), (88, 101, 1.5),
]
DOT = (144, 72, 7.5)
SAMPLES = 24  # por segmento


def catmull(p0, p1, p2, p3, t):
    t2, t3 = t * t, t * t * t
    return tuple(
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3)
        for a, b, c, d in zip(p0, p1, p2, p3)
    )


def centerline():
    pts = [PTS[0]] + PTS + [PTS[-1]]
    out = []
    for i in range(1, len(pts) - 2):
        for s in range(SAMPLES):
            out.append(catmull(pts[i - 1], pts[i], pts[i + 1], pts[i + 2], s / SAMPLES))
    out.append(PTS[-1])
    return out


def outline(line):
    left, right = [], []
    for i, (x, y, w) in enumerate(line):
        a = line[max(i - 1, 0)]
        b = line[min(i + 1, len(line) - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        n = math.hypot(dx, dy) or 1
        nx, ny = -dy / n, dx / n
        left.append((x + nx * w / 2, y + ny * w / 2))
        right.append((x - nx * w / 2, y - ny * w / 2))
    return left, right


def cap(center, w, tangent, side, steps=14):
    """Meia-volta arredondada na ponta: sai da normal "side" (+1 esquerda, -1 direita),
    passa pela direção "tangent" (para fora da linha) e chega à normal oposta."""
    cx, cy = center
    tx, ty = tangent
    n = math.hypot(tx, ty) or 1
    tx, ty = tx / n, ty / n
    nx, ny = -ty * side, tx * side
    pts = []
    for k in range(1, steps):
        a = math.pi * k / steps
        ux = nx * math.cos(a) + tx * math.sin(a)
        uy = ny * math.cos(a) + ty * math.sin(a)
        pts.append((cx + ux * w / 2, cy + uy * w / 2))
    return pts


def main(color='#4f250c'):
    line = centerline()
    left, right = outline(line)
    start, end = line[0], line[-1]
    end_t = (end[0] - line[-2][0], end[1] - line[-2][1])
    start_t = (start[0] - line[1][0], start[1] - line[1][1])
    end_cap = cap(end[:2], end[2], end_t, +1)
    start_cap = cap(start[:2], start[2], start_t, +1)
    poly = left + end_cap + right[::-1] + start_cap
    d = 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in poly) + 'Z'
    cx, cy, r = DOT
    sys.stdout.write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 6 146 146">\n'
        f'  <g id="icon" fill="{color}">\n    <path d="{d}"/>\n'
        f'    <circle cx="{cx}" cy="{cy}" r="{r}"/>\n  </g>\n</svg>\n'
    )


if __name__ == '__main__':
    main(*sys.argv[1:])
