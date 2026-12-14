// The page sets its language before booting either the gallery or the 3D engine.
// Read it at paint time so switching never has to reconstruct the scene.
export const isEnglish = () => document.documentElement.lang === 'en'
export const t = (zh, en) => isEnglish() ? en : zh
export const stopName = stop => t(stop.name, stop.en)
export const stopDescription = stop => t(stop.desc, descriptions[stop.id])

const descriptions = {
 WP: 'Face south from the tree-lined deck. The Academic Building is on your left and the Conference Center on your right. The pavilion sits just south of the bridge, a little east of the junction. Tap it to walk in along the boardwalk. Beyond it lies the Innovation Building.',
 AB: 'A pale stone frame surrounds the glass facade facing the lake. Walk to the Academic Quad and look back for a view of the deep overhang and curved glass wall.',
 CC: 'Look southwest from the bridge across the lake. The long wing of the Conference Center follows the shoreline, then turns east. A planted strip runs between the building and the water along the west bank.',
 IB: 'The waterway narrows near Innovation Road. A broad, pale frame brings together the warm underside of the roof, vertical glass fins and long ribbons of windows.',
 AQ: 'To the west, the glass facade of the Academic Building curves behind a deep overhang. Turn east to follow a line of fountains, trees and lawn along Academic Avenue.',
 LIB: 'Dark vertical fins screen the reading rooms below a projecting glass volume. Seen from Duke Kunshan Square to the east, the two offset sections look like a pair of stacked books.',
 SQ: 'Looking north from the South Gate, the 28.24-meter sculpture marks the southern end of the square. The library is to the left of the main lawn. On the right are the Visitor Center and Administration Building. Continue north to the Community Center.',
 CCT: 'Across Academic Avenue from the main lawn, a glass bridge on the third floor connects the two wings of the Community Center. The residence halls are farther north.',
 SPC: 'The Sports Complex stands at the eastern end of Academic Avenue. Wide panes of glass and metal louvers face the street. Head around the back to find the track and soccer field.',
 AVE: 'Look east from the Academic Quad. Fountains, rows of trees and a central strip of lawn line up along the avenue. Tap a fountain to change the height of its jets.',
 RH: 'Eight undergraduate residence halls form four courtyards in the second phase of campus. From the south, look for the red common area that projects from Building E above two pairs of V-shaped supports.',
 SF: 'Walk north from the Sports Complex to reach the soccer field. An eight-lane running track surrounds the pitch, with two tennis courts to the west.',
 VCT: 'Approach the Visitor Center from the east side of the South Gate. The slender columns of the metal pergola branch out overhead to support a grid of slats and projecting beams.',
 WDR: 'The three-story research institute stands east of the Innovation Building and south of the Academic Quad. Follow the crossing garden paths on its east side to reach the south side of the library.',
 ADB: 'Look east across the lawn for groups of vertical sunshades of varying heights around the tall glass entrance. Walk south to reach the pergola at the Visitor Center.'
}
