"""Additional orchestration. Called with the same ensemble and mix as the bridge."""
def arrange(cue,phrase,theme,tone,bell,whoosh,shatter,drum,march,sinpan):
    # Pip. An inverted fragment of the main melody in a six-beat figure.
    kitchen=[(74,1),(69,.5),(65,1.5),(67,.5),(69,1.5),(60,1),(64,1),(67,1),(65,2),(0,1),(62,1)]
    cue(.15,19.5,'bfcdgb','light',.76)
    phrase(.64,.47,kitchen,'pluck',.054)
    cue(20.1,14.2,'dgca','light',.71)
    cue(35.85,13.4,'gbfc','memory',.73)
    phrase(36.37,.74,kitchen,'glass',.044)
    cue(49.9,10.64,'dba','light',.65)
    cue(61.82,8.1,'fg','memory',.62)
    cue(72.82,5.25,'ga','light',.76)
    cue(82.01,17.42,'bfcdg','light',.74)
    phrase(87.11,.67,kitchen,'flute',.036)
    # The line. Bass whole tones tighten into a rapid string chase.
    cue(100,13.96,'dgex','doom',.6)
    cue(114.1,15.92,'xeaeg','doom',.86)
    cue(130.43,11.31,'dcgb','memory',.65)
    cue(142.05,9.33,'aex','doom',.68)
    cue(151.6,10.64,'dexg','doom',1.04)
    cue(162.45,10.46,'deaxad','battle',1.1)
    cue(174.22,8.58,'bg','memory',.45)
    cue(184.67,16.75,'gfcdg','memory',.62)
    phrase(193.58,.65,kitchen,'glass',.026)
    cue(201.3,6.53,'ba','memory',.55)
    cue(211.62,13.15,'bgca','light',.7)
    # The lift. Pip's woodwind line returns over Rust's string figure.
    cue(225.34,9.42,'gbd','memory',.67)
    cue(235.22,16.94,'dbfca','light',.81)
    phrase(238.26,.59,kitchen,'flute',.04)
    cue(253,10.64,'gca','light',.73)
    cue(264.42,14.56,'fcdg','memory',.64)
    cue(280.6,18.9,'dbgcfd','light',.8)
    phrase(281.06,.87,theme,'glass',.039)
    # The knocks are always three rising notes, the reply is three falling ones.
    for a,h in [(70.16,.53),(176.76,.57),(182.09,.55),(208.03,.485),(211.08,.34)]:
        for j in range(3):
            pitch=[392,440,523.25][2-j if a==208.03 else j]
            pan=.33 if a<200 else -.26
            drum(a+j*h,.54,pan,114)
            bell(a+j*h,pitch,.94,pan)
            bell(a+j*h+.14,pitch,.18,-pan)
    march(.31,5,.3,.28,.3)
    march(32.4,6,.47,.3,.12)
    march(93.7,9,.47,.35,.2)
    march(108.5,5,.9,.42,-.22)
    march(138.03,7,.54,.38)
    march(239.1,6,.4,.32,-.35)
    march(242.46,7,.48,.42,-.33)
    for a in [14.9,36.57,44.68,78.34,79.7,89.4,113.95,114.85,139.76,151.49,161.98,162.64,163.47,164.31,165.09,165.6,167.88,168.61,170.2,171.69,172.38,238.53,277.8,280.6]:
        whoosh(a,1 if 162<a<173 else .57,.41*sinpan(a),.44 if 162<a<173 else 1)
    for a in [36.77,78.54,79.7,82.44,90.01,114.15,116.66,121.48,140.8,151.6,153.25,162.68,164.14,165.61,171.69,172.4,235.19,237.48,280.65]:
        drum(a,1.06 if 114<=a<=173 else .57)
    for a in [36.77,78.54,79.7,82.44,89.24,114.18,116.66,151.63,153.25,162.68,164.14,165.61,171.69,172.4,237.48,280.63]:
        bell(a,110 if 110<a<159 else 660,.73,0,110<a<159)
    for a in [114.15,151.63,165.61,172.48,237.59]:
        shatter(a,.61)
    for i in range(12):
        bell(114.3+i*.14,807+60*(i%4),.26,-.32)
        drum(234.38+i*.28,.23,-.33,77)
    for j in range(3):
        tone(74.96+j*.28,62+j*4,1.4,'pluck',.045)
