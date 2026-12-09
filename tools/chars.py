import numpy as np
from px import Sprite, eyes, blush, mouth, hx, darker

SKIN, SKIN_SH, SKIN_LN = '#FFE3CC', '#F6C7AA', '#D99A7E'

M = Sprite  # mask builders


def head_mask():
    return M.m_ellipse(24, 12, 72, 60)


def dome(pad=3):
    return M.m_ellipse(24 - pad, 12 - pad - 2, 72 + pad, 60)


def bangs_mask(style='girl'):
    if style == 'girl':
        pts = [(21, 50), (22, 26), (30, 13), (48, 7), (66, 13), (74, 26), (75, 50),
               (71, 36), (68, 30), (64, 32), (60, 26), (55, 31), (50, 24), (45, 30),
               (39, 26), (34, 32), (29, 29), (25, 36)]
    elif style == 'boy':
        pts = [(21, 40), (22, 24), (30, 12), (48, 6), (66, 12), (74, 24), (75, 40),
               (71, 30), (66, 34), (61, 26), (55, 32), (49, 24), (43, 31), (37, 25),
               (32, 33), (26, 28)]
    elif style == 'bob':
        pts = [(21, 48), (22, 26), (30, 13), (48, 7), (66, 13), (74, 26), (75, 48),
               (72, 34), (70, 30), (24, 30), (24, 34)]
    elif style == 'slick':
        pts = [(21, 42), (22, 24), (30, 11), (50, 6), (68, 12), (75, 24), (75, 40),
               (71, 28), (60, 22), (46, 22), (36, 26), (28, 34), (25, 40)]
    elif style == 'granny':
        pts = [(21, 46), (22, 24), (30, 13), (48, 8), (66, 13), (74, 24), (75, 46),
               (71, 34), (64, 26), (54, 24), (48, 28), (42, 24), (32, 26), (25, 34)]
    return M.m_poly(pts) & dome()


def shine(sp, color, y0=20, y1=23):
    ring = M.m_ellipse(29, 12, 67, 40) & ~M.m_ellipse(31, 14, 65, 38)
    band = np.zeros_like(ring); band[y0:y1 + 1, :] = True
    sp.img[ring & band & sp.sil] = hx(color)


def chibi_body(sp, shirt, pants, shoe, sleeve=None, legs_skin=False):
    sleeve = sleeve or shirt
    # legs
    leg_c = SKIN if legs_skin else pants
    sp.part(M.m_rect(39, 76, 45, 88), leg_c, k=1)
    sp.part(M.m_rect(51, 76, 57, 88), leg_c, k=1)
    # shoes
    sp.part(M.m_ellipse(36, 85, 47, 93), shoe, k=2)
    sp.part(M.m_ellipse(49, 85, 60, 93), shoe, k=2)
    # torso
    if not legs_skin:
        sp.part(M.m_rect(36, 72, 60, 82, r=3), pants, k=2)
    sp.part(M.m_rect(34, 55, 62, 78, r=8), shirt, k=3)
    # arms
    sp.part(M.m_ellipse(26, 57, 38, 77), sleeve, k=2)
    sp.part(M.m_ellipse(58, 57, 70, 77), sleeve, k=2)
    sp.part(M.m_ellipse(27, 71, 35, 80), SKIN, SKIN_SH, line=SKIN_LN, k=1)
    sp.part(M.m_ellipse(61, 71, 69, 80), SKIN, SKIN_SH, line=SKIN_LN, k=1)


def face(sp, iris, eye_mode='open', mouth_mode='smile', blush_on=True):
    sp.part(head_mask(), SKIN, SKIN_SH, line=SKIN_LN, k=3)
    eyes(sp, 33, 57, 35, iris=iris, mode=eye_mode)
    if blush_on:
        blush(sp, 27, 64, 47)
    mouth(sp, 48, 49, mouth_mode)


# ---------------------------------------------------------------------------
def heroine():
    sp = Sprite()
    H_, HS, HH = '#F7B7C6', '#E592A8', '#FFDCE4'
    # back hair + side locks
    sp.part(M.m_ellipse(18, 8, 78, 66), H_, HS, k=3)
    sp.part(M.m_rect(17, 40, 28, 74, r=5), H_, HS, k=2)
    sp.part(M.m_rect(68, 40, 79, 74, r=5), H_, HS, k=2)
    chibi_body(sp, '#FFF6EC', '#A9D4F5', '#C98B7A', legs_skin=True)
    # skirt
    sp.part(M.m_poly([(35, 70), (61, 70), (65, 82), (31, 82)]), '#A9D4F5', k=2)
    # apron
    sp.part(M.m_rect(38, 58, 58, 83, r=4), '#A8E0D1', '#82C8B5', k=2)
    sp.part(M.m_rect(43, 70, 53, 76, r=2), '#C8EEE3', k=0)
    sp.px([(48, 60), (48, 61)], '#FFFFFF')
    sp.rect(46, 66, 50, 66, '#F7A8B8')  # little heart-ish badge
    sp.px([(47, 65), (49, 65), (48, 67)], '#F7A8B8')
    face(sp, '#B0708A', 'open', 'smile')
    sp.part(bangs_mask('girl'), H_, HS, hl=HH, k=2, hk=1)
    shine(sp, HH)
    # cloud hairpin
    sp.part(M.m_ellipse(60, 15, 68, 22), '#FFFFFF', '#DDEEFA', line='#84B6DE', k=1)
    sp.part(M.m_ellipse(65, 13, 73, 21), '#FFFFFF', '#DDEEFA', line='#84B6DE', k=1)
    sp.part(M.m_ellipse(68, 17, 76, 24), '#FFFFFF', '#DDEEFA', line='#84B6DE', k=1)
    return sp.finish()


def hero():
    sp = Sprite()
    H_, HS, HH = '#C9A48E', '#A8826D', '#E6CBBB'
    sp.part(M.m_ellipse(20, 8, 76, 56), H_, HS, k=3)
    chibi_body(sp, '#FFF6EC', '#8EA2C8', '#8C6A5A')
    sp.part(M.m_rect(38, 58, 58, 84, r=4), '#A8E0D1', '#82C8B5', k=2)
    sp.part(M.m_rect(43, 70, 53, 76, r=2), '#C8EEE3', k=0)
    sp.px([(48, 60), (48, 61)], '#FFFFFF')
    face(sp, '#7A5A4A', 'open', 'open')
    sp.part(bangs_mask('boy'), H_, HS, hl=HH, k=2)
    shine(sp, HH)
    # ahoge
    sp.px([(50, 5), (51, 4), (52, 3), (53, 3), (51, 5), (50, 6)], '#A8826D')
    # cloud pin on side
    sp.part(M.m_ellipse(22, 22, 30, 28), '#FFFFFF', '#DDEEFA', line='#84B6DE', k=1)
    sp.part(M.m_ellipse(26, 20, 33, 27), '#FFFFFF', '#DDEEFA', line='#84B6DE', k=1)
    return sp.finish()


def munji():
    sp = Sprite()
    F, FS, FL = '#ECE3DA', '#CDBFB2', '#A8998C'
    ST = '#BFB0A2'
    # tail
    sp.part(M.m_ellipse(62, 66, 86, 80), F, FS, line=FL, k=2)
    sp.part(M.m_ellipse(76, 54, 88, 74), F, FS, line=FL, k=2)
    # body
    sp.part(M.m_ellipse(24, 50, 72, 93), F, FS, line=FL, k=3)
    sp.part(M.m_ellipse(36, 62, 60, 90), '#FFFFFF', '#EFE8E1', line=FL, k=0)
    # paws
    sp.part(M.m_ellipse(32, 84, 44, 93), F, FS, line=FL, k=1)
    sp.part(M.m_ellipse(52, 84, 64, 93), F, FS, line=FL, k=1)
    sp.px([(36, 89), (39, 89), (56, 89), (59, 89)], FL)
    # ears
    for pts, inner in (([(22, 30), (24, 6), (42, 20)], [(26, 24), (27, 12), (36, 20)]),
                       ([(74, 30), (72, 6), (54, 20)], [(70, 24), (69, 12), (60, 20)])):
        sp.part(M.m_poly(pts), F, FS, line=FL, k=1)
        sp.part(M.m_poly(inner), '#F7B7C6', k=0, line_on=False)
    # head
    hm = M.m_ellipse(18, 14, 78, 62)
    sp.part(hm, F, FS, line=FL, k=3)
    # tabby stripes
    for x in (42, 47, 52):
        sp.rect(x, 16, x + 1, 22, ST)
    for y in (32, 36):
        sp.rect(20, y, 24, y + 1, ST)
        sp.rect(72, y, 76, y + 1, ST)
    # muzzle
    sp.part(M.m_ellipse(38, 42, 58, 56), '#FFFFFF', '#F2ECE6', line_on=False, k=0)
    # eyes (green, round)
    for ex in (31, 56):
        sp.rect(ex, 33, ex + 7, 41, '#4A3328')
        sp.rect(ex + 1, 34, ex + 6, 40, '#8FD3A9')
        sp.rect(ex + 3, 34, ex + 4, 40, '#4A3328')
        sp.px([(ex + 1, 34), (ex + 2, 34), (ex + 1, 35)], '#FFFFFF')
    sp.px([(47, 45), (48, 45), (49, 45), (48, 46)], '#F48FA5')  # nose
    mouth(sp, 48, 47, 'cat')
    blush(sp, 25, 66, 44)
    # whiskers
    sp.px([(18, 46), (19, 46), (20, 47), (17, 50), (18, 50), (19, 50)], FL)
    sp.px([(77, 46), (76, 46), (75, 47), (78, 50), (77, 50), (76, 50)], FL)
    # coral scarf + bell
    sp.part(M.m_rect(28, 58, 68, 64, r=3), '#F4978E', '#E07A72', k=1)
    sp.part(M.m_ellipse(44, 62, 52, 70), '#FFE08A', '#E8C564', line='#C9A24A', k=1)
    sp.px([(48, 67)], '#8C6A3A')
    return sp.finish()


def grandma():
    sp = Sprite()
    H_, HS, HH = '#E8E6F0', '#C6C3D6', '#FFFFFF'
    sp.part(M.m_ellipse(37, 0, 59, 18), H_, HS, hl=HH, k=2)  # bun
    sp.part(M.m_rect(45, 6, 51, 10), '#CDB8F0', k=0)  # hairpin
    sp.part(M.m_ellipse(19, 9, 77, 60), H_, HS, k=3)
    chibi_body(sp, '#CDB8F0', '#8C7FA8', '#9C7B6B')
    sp.part(M.m_poly([(34, 68), (62, 68), (66, 86), (30, 86)]), '#B8A3DE', '#9F89C8', k=2)
    sp.part(M.m_rect(44, 56, 52, 72), '#FFF6EC', k=0)
    for y in (58, 63, 68):
        sp.px([(48, y)], '#FFE08A')
    face(sp, '#7A6A8E', 'smile', 'smile')
    sp.part(bangs_mask('granny'), H_, HS, hl=HH, k=2)
    # round glasses
    for cx in (36, 59):
        ring = M.m_ellipse(cx - 6, 34, cx + 6, 46) & ~M.m_ellipse(cx - 5, 35, cx + 5, 45)
        sp.img[ring] = hx('#B08A6E')
    sp.rect(43, 39, 52, 39, '#B08A6E')
    # wrinkle smile lines
    sp.px([(30, 48), (66, 48)], SKIN_LN)
    return sp.finish()


def haneul():
    sp = Sprite()
    H_, HS, HH = '#7D8DB8', '#63729C', '#A3B0D3'
    # backpack behind
    sp.part(M.m_rect(27, 54, 69, 82, r=8), '#FFE08A', '#E8C564', k=2)
    sp.part(M.m_ellipse(20, 8, 76, 60), H_, HS, k=3)
    sp.part(M.m_rect(19, 34, 29, 58, r=4), H_, HS, k=2)
    sp.part(M.m_rect(67, 34, 77, 58, r=4), H_, HS, k=2)
    chibi_body(sp, '#A9D4F5', '#6E7FA8', '#5B6E96')
    # collar + tie
    sp.part(M.m_poly([(40, 55), (48, 62), (56, 55)]), '#FFFFFF', k=0)
    sp.part(M.m_poly([(46, 60), (50, 60), (51, 70), (48, 73), (45, 70)]), '#F4978E', k=1)
    # straps
    sp.rect(37, 57, 39, 74, '#E8C564')
    sp.rect(57, 57, 59, 74, '#E8C564')
    face(sp, '#5D6FA0', 'open', 'o')
    sp.part(bangs_mask('bob'), H_, HS, hl=HH, k=2)
    shine(sp, HH)
    # pencil behind ear
    sp.part(M.m_rect(70, 22, 73, 36), '#FFE08A', k=0)
    sp.px([(71, 37), (72, 37)], '#4A3328')
    # sweat drop
    sp.part(M.m_ellipse(74, 40, 79, 47), '#CDEBFF', line='#84B6DE', k=0)
    return sp.finish()


def rival():
    sp = Sprite()
    H_, HS, HH = '#6A6378', '#524C5E', '#8E87A0'
    sp.part(M.m_ellipse(20, 8, 76, 54), H_, HS, k=3)
    chibi_body(sp, '#FFFFFF', '#5B5566', '#3F3A48')
    # vest
    sp.part(M.m_poly([(34, 58), (45, 58), (48, 70), (51, 58), (62, 58), (62, 78), (34, 78)]),
            '#9A7563', '#7E5D4D', k=2)
    for y in (66, 72):
        sp.px([(48, y + 2)], '#FFE08A')
    # bow tie
    sp.part(M.m_poly([(41, 55), (48, 59), (41, 63)]), '#F4978E', '#E07A72', k=1)
    sp.part(M.m_poly([(55, 55), (48, 59), (55, 63)]), '#F4978E', '#E07A72', k=1)
    face(sp, '#6B5A7E', 'smug', 'smirk', blush_on=False)
    # angled brows
    sp.px([(32, 33), (33, 33), (34, 32), (35, 32), (36, 32), (37, 33), (38, 33)], '#4A3328')
    sp.px([(57, 33), (58, 33), (59, 32), (60, 32), (61, 32), (62, 33), (63, 33)], '#4A3328')
    sp.part(M.m_ellipse(30, 2, 66, 22), H_, HS, hl=HH, k=2)
    sp.part(bangs_mask('slick'), H_, HS, hl=HH, k=2)
    for i in range(9):
        sp.px([(36 + i * 3, 9 + i // 2)], HS)
        sp.px([(34 + i * 3, 16 + i // 3)], HS)
    shine(sp, '#B5AEC6', 12, 14)
    # coffee cup in hand
    sp.part(M.m_poly([(62, 67), (73, 67), (71, 81), (64, 81)]), '#FFFFFF', '#E6E0DA', line='#9A7563', k=1)
    sp.part(M.m_rect(61, 64, 74, 67, r=1), '#5B5566', k=0)
    sp.rect(63, 71, 72, 75, '#C9A48E')
    sp.px([(66, 73), (67, 73), (68, 73)], '#FFFFFF')
    sp.px([(66, 61), (67, 60), (68, 61), (69, 60)], '#D8D2CC')
    return sp.finish()


CHARS = [
    ('heroine', '주인공 (여)', heroine),
    ('hero', '주인공 (남)', hero),
    ('munji', '먼지', munji),
    ('grandma', '옆집 할머니', grandma),
    ('haneul', '하늘이', haneul),
    ('rival', '강도윤 사장', rival),
]


def customer(girl, hair, hair_sh, hair_hl, shirt, pants, shoe, iris,
             extra=None, eye_mode='open', mouth_mode='smile', legs_skin=False, skirt=None):
    sp = Sprite()
    if girl:
        sp.part(M.m_ellipse(18, 8, 78, 64), hair, hair_sh, k=3)
        sp.part(M.m_rect(18, 38, 28, 66, r=5), hair, hair_sh, k=2)
        sp.part(M.m_rect(68, 38, 78, 66, r=5), hair, hair_sh, k=2)
    else:
        sp.part(M.m_ellipse(20, 8, 76, 56), hair, hair_sh, k=3)
    chibi_body(sp, shirt, pants, shoe, legs_skin=legs_skin)
    if skirt:
        sp.part(M.m_poly([(35, 70), (61, 70), (65, 82), (31, 82)]), skirt, k=2)
    face(sp, iris, eye_mode, mouth_mode)
    sp.part(bangs_mask('girl' if girl else 'boy'), hair, hair_sh, hl=hair_hl, k=2)
    shine(sp, hair_hl)
    if extra:
        extra(sp)
    return sp.finish()


def _bow(sp):
    sp.part(M.m_poly([(56, 10), (66, 16), (56, 22)]), '#F4978E', '#E07A72', k=1)
    sp.part(M.m_poly([(76, 10), (66, 16), (76, 22)]), '#F4978E', '#E07A72', k=1)


def _tie(sp):
    sp.part(M.m_poly([(46, 57), (50, 57), (51, 70), (48, 73), (45, 70)]), '#6E7FA8', k=1)


def _hood(sp):
    sp.rect(44, 58, 45, 66, '#FFFFFF'); sp.rect(51, 58, 52, 66, '#FFFFFF')


def _twin(sp):
    sp.part(M.m_ellipse(8, 20, 24, 44), '#8ED1C6', '#6CB5A9', k=2)
    sp.part(M.m_ellipse(72, 20, 88, 44), '#8ED1C6', '#6CB5A9', k=2)


def _glasses(sp):
    for cx in (36, 60):
        ring = M.m_ellipse(cx - 6, 33, cx + 6, 46) & ~M.m_ellipse(cx - 5, 34, cx + 5, 45)
        sp.img[ring] = hx('#5B4033')
    sp.rect(43, 38, 53, 38, '#5B4033')


GENERIC = [
    ('c_daon', '꼬마 다온', lambda: customer(True, '#F5D98F', '#DDBB6A', '#FFF0C4', '#F7B7C6', '#A9D4F5', '#C98B7A', '#8A6A3A', _bow, legs_skin=True, skirt='#F7A8B8')),
    ('c_minsu', '회사원 민수', lambda: customer(False, '#7B6A62', '#5F504A', '#A3938A', '#DDEFFC', '#6E7FA8', '#4A3F48', '#5B4A42', _tie, mouth_mode='o')),
    ('c_jiwoo', '책벌레 지우', lambda: customer(True, '#CDB8F0', '#AE97D8', '#E8DDFA', '#A8E0D1', '#8C7FA8', '#8C6A5A', '#6E5A8E', _glasses)),
    ('c_junho', '축구왕 준호', lambda: customer(False, '#E9A97E', '#C98A62', '#F6CBAE', '#FFE08A', '#6E7FA8', '#F4978E', '#7A5A4A', _hood, mouth_mode='open')),
    ('c_sora', '노래쟁이 소라', lambda: customer(True, '#8ED1C6', '#6CB5A9', '#C2ECE5', '#CDB8F0', '#A9D4F5', '#8C7FA8', '#3F8A7E', _twin, eye_mode='smile', legs_skin=True, skirt='#A9D4F5')),
    ('c_grandpa', '바둑 할아버지', lambda: customer(False, '#DCDCE4', '#B8B8C6', '#FFFFFF', '#C9A48E', '#7B6A62', '#5B4A42', '#5B4A42', _glasses, eye_mode='smile')),
]
