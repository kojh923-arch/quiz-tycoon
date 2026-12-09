"""Menu (32px) and furniture (48px) sprites."""
import px
from px import hx


def S(size):
    px.W = px.H = size
    return px.Sprite()


E = px.Sprite  # mask builders (read px.W/H at call time)


# ---------------------------------------------------------------- menus 32px
def cup(sp, body, sleeve=None):
    sp.part(E.m_poly([(8, 10), (24, 10), (22, 29), (10, 29)]), '#FFFFFF', '#E6E0DA', line='#B8A69A', k=1)
    if sleeve:
        sp.part(E.m_poly([(9, 16), (23, 16), (22, 24), (10, 24)]), sleeve, k=1)
    sp.part(E.m_rect(6, 7, 25, 11, r=2), body, k=1)


def americano():
    sp = S(32)
    cup(sp, '#8C6A5A', '#C9A48E')
    sp.px([(15, 19), (16, 19), (17, 19), (16, 20)], '#FFFFFF')
    sp.px([(13, 3), (14, 2), (15, 3), (18, 4), (19, 3), (20, 4)], '#D8D2CC')
    return sp.finish()


def strawberry():
    sp = S(32)
    sp.part(E.m_poly([(8, 10), (24, 10), (22, 29), (10, 29)]), '#FFD3DD', '#F7B7C6', line='#E592A8', k=1)
    sp.part(E.m_rect(8, 20, 24, 29), '#F7A8B8', k=0, line_on=False, clip=E.m_poly([(8, 10), (24, 10), (22, 29), (10, 29)]))
    sp.part(E.m_ellipse(8, 3, 24, 12), '#FFFFFF', '#F2ECE6', k=1)
    sp.part(E.m_ellipse(14, 0, 20, 6), '#F4978E', '#E07A72', k=1)
    sp.px([(16, 0), (17, 0)], '#8FD3A9')
    sp.rect(20, 0, 21, 9, '#A9D4F5')
    return sp.finish()


def lemonade():
    sp = S(32)
    g = E.m_poly([(8, 8), (24, 8), (23, 29), (9, 29)])
    sp.part(g, '#FFF3B8', '#FFE08A', line='#C9A24A', k=1)
    sp.part(E.m_rect(10, 12, 22, 28), '#FFE08A', k=0, line_on=False, clip=g)
    sp.px([(12, 15), (13, 17), (18, 14), (19, 20), (15, 23)], '#FFFFFF')
    sp.part(E.m_ellipse(18, 3, 29, 14), '#FFE08A', '#F2C94C', line='#C9A24A', k=1)
    sp.part(E.m_ellipse(20, 5, 27, 12), '#FFF6C9', k=0, line_on=False)
    sp.rect(12, 1, 13, 10, '#F7A8B8')
    return sp.finish()


def muffin():
    sp = S(32)
    sp.part(E.m_poly([(7, 17), (25, 17), (22, 30), (10, 30)]), '#F7B7C6', '#E592A8', k=1)
    for x in (11, 15, 19):
        sp.rect(x, 19, x, 29, '#E592A8')
    sp.part(E.m_ellipse(5, 5, 27, 21), '#8C6A5A', '#70523F', hl='#B08A6E', k=2)
    sp.px([(10, 11), (15, 9), (20, 12), (13, 15), (18, 16), (22, 9)], '#4A3328')
    return sp.finish()


def cloudcake():
    sp = S(32)
    sp.part(E.m_ellipse(3, 25, 29, 31), '#DDEFFC', '#A9D4F5', k=1)
    sp.part(E.m_rect(6, 13, 26, 27, r=3), '#FFFFFF', '#E1F0FC', line='#84B6DE', k=2)
    sp.rect(6, 19, 26, 20, '#A9D4F5')
    sp.part(E.m_ellipse(7, 6, 17, 15), '#FFFFFF', '#E1F0FC', line='#84B6DE', k=1)
    sp.part(E.m_ellipse(13, 3, 23, 14), '#FFFFFF', '#E1F0FC', line='#84B6DE', k=1)
    sp.part(E.m_ellipse(19, 7, 27, 15), '#FFFFFF', '#E1F0FC', line='#84B6DE', k=1)
    sp.px([(15, 2), (16, 1), (17, 2)], '#FFE08A')
    return sp.finish()


def rainbow():
    sp = S(32)
    g = E.m_poly([(8, 6), (24, 6), (23, 29), (9, 29)])
    sp.part(g, '#FFFFFF', line='#B8A69A', k=0)
    cols = ['#CDB8F0', '#A9D4F5', '#A8E0D1', '#FFE08A', '#FFC9A8', '#F7A8B8']
    for i, c in enumerate(cols):
        y0 = 25 - i * 3
        sp.part(E.m_rect(9, y0, 23, y0 + 3), c, k=0, line_on=False, clip=g)
    sp.part(E.m_ellipse(17, 1, 25, 9), '#F4978E', '#E07A72', k=1)
    return sp.finish()


MENUS = [('m_americano', americano), ('m_strawberry', strawberry), ('m_lemon', lemonade),
         ('m_muffin', muffin), ('m_cloudcake', cloudcake), ('m_rainbow', rainbow)]


# ------------------------------------------------------------ furniture 48px
def t_round():
    sp = S(48)
    sp.part(E.m_rect(21, 22, 26, 42), '#C9A48E', k=1)
    sp.part(E.m_ellipse(12, 40, 36, 46), '#C9A48E', k=1)
    sp.part(E.m_ellipse(4, 14, 44, 28), '#FFE08A', '#E8C564', hl='#FFF3C4', k=2)
    sp.part(E.m_rect(20, 10, 27, 18, r=1), '#FFFFFF', line='#B8A69A', k=0)
    return sp.finish()


def t_wood():
    sp = S(48)
    sp.part(E.m_rect(6, 24, 10, 45), '#A8826D', k=1)
    sp.part(E.m_rect(38, 24, 42, 45), '#A8826D', k=1)
    sp.part(E.m_rect(2, 17, 46, 26, r=2), '#C9A48E', '#A8826D', hl='#E2C3B2', k=2)
    sp.part(E.m_ellipse(8, 8, 18, 18), '#F7B7C6', k=1)
    sp.part(E.m_rect(28, 10, 36, 17), '#FFFFFF', line='#B8A69A', k=0)
    return sp.finish()


def t_sofa():
    sp = S(48)
    sp.part(E.m_rect(4, 12, 44, 34, r=6), '#CDB8F0', '#AE97D8', hl='#E8DDFA', k=2)
    sp.part(E.m_rect(1, 22, 11, 42, r=4), '#B8A3DE', '#9F89C8', k=2)
    sp.part(E.m_rect(37, 22, 47, 42, r=4), '#B8A3DE', '#9F89C8', k=2)
    sp.part(E.m_rect(9, 30, 39, 42, r=3), '#CDB8F0', '#AE97D8', k=2)
    sp.part(E.m_ellipse(14, 16, 24, 28), '#FFE08A', k=1)
    sp.rect(6, 43, 8, 46, '#8C6A5A'); sp.rect(40, 43, 42, 46, '#8C6A5A')
    return sp.finish()


def t_bar():
    sp = S(48)
    sp.part(E.m_rect(2, 14, 46, 20, r=2), '#A9D4F5', '#84B6DE', hl='#DDEFFC', k=1)
    sp.part(E.m_rect(8, 20, 11, 46), '#8C7FA8', k=0)
    sp.part(E.m_rect(37, 20, 40, 46), '#8C7FA8', k=0)
    sp.part(E.m_ellipse(14, 26, 24, 32), '#F7A8B8', k=1)
    sp.part(E.m_rect(18, 31, 20, 46), '#8C7FA8', k=0)
    sp.part(E.m_ellipse(26, 26, 36, 32), '#F7A8B8', k=1)
    sp.part(E.m_rect(30, 31, 32, 46), '#8C7FA8', k=0)
    return sp.finish()


def l_pendant():
    sp = S(48)
    sp.rect(23, 0, 24, 16, '#8C6A5A')
    sp.part(E.m_poly([(12, 30), (24, 14), (36, 30)]), '#A8E0D1', '#82C8B5', k=2)
    sp.part(E.m_ellipse(19, 26, 29, 36), '#FFF3B8', '#FFE08A', k=1)
    sp.px([(14, 40), (24, 42), (34, 40)], '#FFE08A')
    return sp.finish()


def l_stand():
    sp = S(48)
    sp.part(E.m_ellipse(14, 42, 34, 47), '#8C7FA8', k=1)
    sp.part(E.m_rect(23, 16, 25, 44), '#8C7FA8', k=0)
    sp.part(E.m_poly([(12, 18), (17, 2), (31, 2), (36, 18)]), '#FFE4EC', '#F7B7C6', k=2)
    sp.px([(22, 19), (23, 20), (24, 20), (25, 19)], '#FFE08A')
    return sp.finish()


def l_star():
    sp = S(48)
    sp.rect(23, 0, 24, 10, '#8C6A5A')
    pts = [(24, 8), (28, 18), (39, 19), (31, 26), (34, 37), (24, 31), (14, 37), (17, 26), (9, 19), (20, 18)]
    sp.part(E.m_poly(pts), '#FFE08A', '#F2C94C', hl='#FFF6C9', k=2)
    sp.px([(6, 10), (42, 12), (8, 40), (40, 42)], '#FFE08A')
    return sp.finish()


def l_string():
    sp = S(48)
    for x in range(1, 47):
        y = 8 + int(6 * ((x - 24) / 23) ** 2 * -1 + 6)
        sp.px([(x, y)], '#8C6A5A')
    cols = ['#F7A8B8', '#FFE08A', '#A8E0D1', '#A9D4F5', '#CDB8F0']
    for i, x in enumerate(range(5, 46, 8)):
        y = 8 + int(6 * ((x - 24) / 23) ** 2 * -1 + 6)
        sp.part(E.m_ellipse(x - 3, y + 1, x + 3, y + 9), cols[i % 5], k=1)
    return sp.finish()


def pot(sp, c='#F4978E', s='#E07A72'):
    sp.part(E.m_poly([(14, 32), (34, 32), (31, 46), (17, 46)]), c, s, k=2)
    sp.part(E.m_rect(12, 30, 36, 34, r=1), c, s, k=1)


def p_monstera():
    sp = S(48)
    for box in [(4, 6, 24, 24), (22, 2, 44, 22), (10, 16, 30, 32), (24, 14, 42, 30)]:
        sp.part(E.m_ellipse(*box), '#8FD3A9', '#6FB88C', hl='#B6E6C8', k=2)
    pot(sp)
    return sp.finish()


def p_cactus():
    sp = S(48)
    sp.part(E.m_rect(19, 6, 29, 34, r=5), '#8FD3A9', '#6FB88C', hl='#B6E6C8', k=2)
    sp.part(E.m_rect(9, 14, 17, 26, r=4), '#8FD3A9', '#6FB88C', k=1)
    sp.part(E.m_rect(31, 10, 39, 22, r=4), '#8FD3A9', '#6FB88C', k=1)
    sp.px([(23, 4), (24, 3), (25, 4), (24, 5)], '#F7A8B8')
    pot(sp, '#A9D4F5', '#84B6DE')
    return sp.finish()


def p_tulip():
    sp = S(48)
    for cx, c in ((14, '#F7A8B8'), (24, '#FFE08A'), (34, '#CDB8F0')):
        sp.rect(cx, 14, cx + 1, 32, '#6FB88C')
        sp.part(E.m_poly([(cx - 5, 6), (cx - 2, 10), (cx, 4), (cx + 3, 10), (cx + 6, 6), (cx + 5, 16), (cx - 4, 16)]), c, k=1)
    pot(sp, '#FFFFFF', '#E6E0DA')
    return sp.finish()


def p_hanging():
    sp = S(48)
    sp.px([(24 - i, i) for i in range(0, 10)] + [(24 + i, i) for i in range(0, 10)], '#8C6A5A')
    for x, ln in ((12, 34), (18, 44), (25, 38), (31, 46), (36, 32)):
        sp.part(E.m_rect(x, 14, x + 3, ln), '#8FD3A9', '#6FB88C', k=1)
        sp.part(E.m_ellipse(x - 2, ln - 4, x + 5, ln + 1), '#8FD3A9', '#6FB88C', k=1)
    sp.part(E.m_ellipse(8, 6, 40, 16), '#8FD3A9', '#6FB88C', hl='#B6E6C8', k=1)
    sp.part(E.m_poly([(10, 12), (38, 12), (34, 24), (14, 24)]), '#FFE4EC', '#F7B7C6', k=2)
    return sp.finish()


def w_clock():
    sp = S(48)
    sp.part(E.m_ellipse(6, 6, 42, 42), '#FFFFFF', '#E6E0DA', line='#C9A48E', k=2)
    sp.part(E.m_ellipse(2, 2, 46, 46) & ~E.m_ellipse(6, 6, 42, 42), '#A8E0D1', '#82C8B5', k=1)
    for x, y in ((23, 9), (23, 37), (9, 23), (37, 23)):
        sp.rect(x, y, x + 1, y + 1, '#5B4033')
    sp.rect(23, 14, 24, 24, '#5B4033'); sp.rect(24, 23, 32, 24, '#F4978E')
    return sp.finish()


def w_frame():
    sp = S(48)
    sp.part(E.m_rect(4, 8, 44, 40, r=2), '#C9A48E', '#A8826D', k=2)
    sp.part(E.m_rect(9, 13, 39, 35), '#DDEFFC', k=0)
    sp.part(E.m_poly([(9, 35), (20, 22), (28, 30), (33, 25), (39, 32), (39, 35)]), '#8FD3A9', k=0, line_on=False)
    sp.part(E.m_ellipse(29, 15, 35, 21), '#FFE08A', k=0, line_on=False)
    return sp.finish()


def w_board():
    sp = S(48)
    sp.part(E.m_rect(4, 6, 44, 42, r=2), '#C9A48E', '#A8826D', k=1)
    sp.part(E.m_rect(8, 10, 40, 38), '#5F7A6E', k=0)
    for i, c in enumerate(('#FFFFFF', '#FFE08A', '#F7B7C6')):
        sp.rect(12, 15 + i * 8, 28 - i * 3, 16 + i * 8, c)
        sp.rect(33, 15 + i * 8, 36, 16 + i * 8, '#FFFFFF')
    return sp.finish()


def w_shelf():
    sp = S(48)
    sp.part(E.m_rect(2, 30, 46, 34), '#C9A48E', '#A8826D', k=1)
    for x, h, c in ((5, 16, '#F7A8B8'), (11, 20, '#A9D4F5'), (17, 14, '#FFE08A'), (23, 18, '#CDB8F0')):
        sp.part(E.m_rect(x, 30 - h, x + 5, 30), c, k=1)
    sp.part(E.m_ellipse(32, 16, 44, 30), '#8FD3A9', '#6FB88C', k=1)
    return sp.finish()


def c_record():
    sp = S(48)
    sp.part(E.m_rect(4, 24, 44, 44, r=3), '#F7B7C6', '#E592A8', k=2)
    sp.part(E.m_ellipse(8, 18, 34, 34), '#4A3F48', '#3A3138', k=1)
    sp.part(E.m_ellipse(17, 23, 25, 29), '#FFE08A', k=0)
    sp.rect(36, 16, 38, 30, '#B8A69A')
    sp.px([(38, 10), (40, 8), (42, 10)], '#5B4033')
    return sp.finish()


def c_catbed():
    sp = S(48)
    sp.part(E.m_ellipse(2, 26, 46, 46), '#A9D4F5', '#84B6DE', k=2)
    sp.part(E.m_ellipse(8, 28, 40, 40), '#FFFFFF', '#E1F0FC', k=0)
    sp.part(E.m_ellipse(14, 22, 34, 38), '#FFE08A', '#E8C564', k=1)
    sp.px([(20, 28), (21, 28), (27, 28), (28, 28)], '#5B4033')
    return sp.finish()


def c_cakestand():
    sp = S(48)
    sp.part(E.m_rect(22, 30, 26, 44), '#DDEFFC', k=0)
    sp.part(E.m_ellipse(10, 40, 38, 46), '#DDEFFC', '#A9D4F5', k=1)
    sp.part(E.m_ellipse(4, 26, 44, 33), '#FFFFFF', '#E1F0FC', line='#84B6DE', k=1)
    sp.part(E.m_rect(12, 12, 36, 28, r=4), '#FFE4EC', '#F7B7C6', k=2)
    sp.part(E.m_rect(12, 12, 36, 16, r=3), '#FFFFFF', k=0)
    sp.part(E.m_ellipse(20, 5, 28, 13), '#F4978E', k=1)
    return sp.finish()


def c_flower():
    sp = S(48)
    vase = E.m_poly([(16, 24), (32, 24), (34, 46), (14, 46)])
    sp.part(vase, '#DDEFFC', '#A9D4F5', line='#84B6DE', k=1)
    for cx, cy, c in ((16, 12, '#F7A8B8'), (26, 8, '#FFE08A'), (34, 14, '#CDB8F0'), (22, 18, '#FFFFFF')):
        sp.part(E.m_ellipse(cx - 5, cy - 5, cx + 5, cy + 5), c, k=1)
        sp.px([(cx, cy)], '#F2C94C')
    return sp.finish()


ITEMS = [(f.__name__, f) for f in (t_round, t_wood, t_sofa, t_bar, l_pendant, l_stand, l_star,
                                   l_string, p_monstera, p_cactus, p_tulip, p_hanging, w_clock,
                                   w_frame, w_board, w_shelf, c_record, c_catbed, c_cakestand,
                                   c_flower)]
