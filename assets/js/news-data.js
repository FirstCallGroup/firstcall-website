/* FirstCall Group press-release data.
 * Single source of truth for /news and /news/article.html.
 * Adding a new release: prepend a new object to the array.
 * Scheduled publishing: news.html and news/article.html hide any entry whose
 * isoDate is in the future (midnight US Central), so future-dated entries can
 * be staged here and go live automatically on their date.
 * Fields:
 *   id            URL slug (used as ?id= in article.html)
 *   date          Human-readable date for display
 *   isoDate       YYYY-MM-DD for <time datetime=...>
 *   category      "acquisition" | "company" | "expansion"
 *   categoryLabel Display label for the category chip
 *   headline      Press release headline
 *   summary       1–2 sentence card preview (under ~200 chars)
 *   body          Array of paragraphs (full release body)
 */
window.NEWS_DATA = [
  {
    id: "2026-12-07-concept-national",
    date: "December 7, 2026",
    isoDate: "2026-12-07",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Concept National to Strengthen Retail Facility Services",
    summary: "FirstCall has partnered with Concept National, a New Jersey and Long Island–based provider of HVAC, mechanical, and store maintenance services supporting retail customers nationwide.",
    body: [
      "FirstCall Group (\"FirstCall\") has partnered with Concept National, a New Jersey and Long Island–based provider of HVAC, mechanical, and store maintenance services supporting retail customers nationwide. The partnership brings additional service expertise to FirstCall's growing network and creates opportunities to support the team's continued growth.",
      "“After years of building Concept National, partnering with FirstCall Group seemed like a perfect fit,” said Charles Garizio, President of Concept National. “Their national reach and infrastructure let us scale services we could not have delivered on our own, and most importantly, it gives our people room to grow as the business continues to expand.”",
      "“Charles Garizio and the Concept National team built their business the way the best ones get built, by answering the call around the clock and keeping their customers up and running,” said Evan Eachus, CEO and Founder of FirstCall Group. “Their self-performing HVAC and mechanical service across New Jersey and the New York metro is a natural complement to the significant presence FirstCall has already established in the region. We are proud to welcome Concept National to the FirstCall team and excited about what we will build together.”",
      "About Concept National",
      "Founded in 2013, Concept National provides retail facility maintenance services, including HVAC service, heating, refrigeration, and maintenance contracts. With locations in New Jersey and Long Island, the company supports stores across the United States."
    ]
  },
  {
    id: "2026-11-30-mechtrend-solutions",
    date: "November 30, 2026",
    isoDate: "2026-11-30",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with MechTrend Solutions to Strengthen Building Automation Capabilities",
    summary: "FirstCall has partnered with MechTrend Solutions, a Fort Worth–area building automation services provider supporting commercial and institutional customers across the United States.",
    body: [
      "FirstCall Group (\"FirstCall\") has partnered with MechTrend Solutions, a Texas-based building automation services provider supporting customers across the United States. The partnership adds technical expertise to FirstCall's growing network and creates opportunities to help customers manage their facilities more effectively.",
      "“This is not simply about becoming part of a larger organization. It is about having the right partner to help us become a better organization,” said Wes Moore, President of MechTrend Solutions. “I am excited about what lies ahead. I believe FirstCall provides us with an opportunity to take care of our people better, serve our customers better, and create opportunities for growth that will benefit everyone involved.”",
      "“Wes Moore and the MechTrend team have spent nearly twenty years earning the trust of customers in Texas and well beyond it, with a controls team built to deploy wherever the work is. That capability is exactly what our customers are asking for, and it strengthens the building automation offering across the entire FirstCall network,” said Evan Eachus, CEO and Founder of FirstCall Group. “We are proud to welcome MechTrend to the FirstCall team and look forward to building the next chapter together.”",
      "About MechTrend Solutions",
      "Based in the Fort Worth area, MechTrend Solutions provides building automation services focused on facility management and energy efficiency. The company offers system installation, integration, remote diagnostics, and onsite support for commercial and institutional customers."
    ]
  },
  {
    id: "2026-10-07-air-comfort-group",
    date: "October 7, 2026",
    isoDate: "2026-10-07",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Air Comfort Group to Expand in Southeast Texas and Industrial Markets",
    summary: "FirstCall has partnered with Air Comfort Group, a Beaumont, Texas–based provider of commercial and industrial HVAC and building controls serving customers across Texas and the Gulf Coast since 1954.",
    body: [
      "FirstCall Group (\"FirstCall\") has partnered with Air Comfort Group, a leading provider of commercial and industrial HVAC solutions and building controls. Air Comfort Group is based in Beaumont, Texas and serves industrial, marine, and commercial customers across Texas and the Gulf Coast. This strategic partnership positions Air Comfort to expand its commercial and industrial capabilities, invest in growth, and continue delivering the exceptional service that customers have come to trust since 1954.",
      "Air Comfort will continue operating under its current leadership team, including President Bret Babineaux. “I'm excited for the path we're on and what we will achieve with FirstCall as our partner,” said Bret Babineaux. “After 72 years servicing Jefferson and surrounding counties, offshore assets, and customers across the globe, ACG has found a likeminded partner in FirstCall. I never thought we would find a partner that cares for our greatest asset—our coworkers—as we do. We have already seen positive changes to bring greater opportunities to ACG and our team.”",
      "Evan Eachus, CEO of FirstCall Group, added, “It's been a great privilege getting to know Bret and his family over the last year and we are excited to partner with Air Comfort to expand our capabilities together. Customers will continue to work with the same trusted team members—whether they need a custom chiller modification, a controls upgrade, or hazardous-duty equipment for a plant environment—now with the added support of a national network of resources. I look forward to what we'll achieve together.”",
      "About Air Comfort",
      "Founded in 1954, Air Comfort is a leading commercial and industrial HVACR contractor based in Beaumont, Texas, serving the Golden Triangle and the Gulf Coast. Known for its chiller modifications and customizations, controls expertise, and extensive experience in the most demanding industrial, hazardous-duty, and marine environments, Air Comfort helps clients keep their facilities running efficiently, safely, and reliably."
    ]
  },
  {
    id: "2026-09-03-lowder-brothers",
    date: "September 3, 2026",
    isoDate: "2026-09-03",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Lowder Brothers to Expand in Arkansas and Oklahoma",
    summary: "FirstCall has partnered with Lowder Brothers Heating and Air, an HVAC services company based in Pocola, Oklahoma, serving customers across western Arkansas and eastern Oklahoma.",
    body: [
      "FirstCall Group (\"FirstCall\"), a leading commercial services company, has partnered with Lowder Brothers Heating and Air, an HVAC services company serving customers across western Arkansas and eastern Oklahoma.",
      "Founded in 2008 by brothers Justin and Heath Lowder, Lowder Brothers has built a strong reputation for quality heating and cooling services and a commitment to its local communities. Based in Pocola, Oklahoma, the company provides HVAC service, planned maintenance, replacement, and installation and has developed experience supporting larger commercial and institutional facilities throughout the region.",
      "Evan Eachus, CEO of FirstCall, said, “We're excited to welcome the Lowder Brothers team to FirstCall. Lowder Brothers has earned a strong reputation for dependable, trustworthy service across Arkansas and Oklahoma. We believe this partnership will fuel continued growth and open up great career opportunities for the team.”"
    ]
  },
  {
    id: "2026-08-10-chris-landreth-svp-mergers-integration",
    date: "August 10, 2026",
    isoDate: "2026-08-10",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Chris Landreth Named SVP of Mergers & Integration",
    summary: "FirstCall has promoted Chris Landreth to Senior Vice President of Mergers & Integration. Chris co-founded STR Mechanical, FirstCall's first partner branch, and joined FirstCall in 2022.",
    body: [
      "We are excited to announce that Chris Landreth has been named Senior Vice President of Mergers & Integration.",
      "Chris joined FirstCall in 2022 as Group President, most recently overseeing operations for Ohio, New York, Virginia, and the Carolinas. In his new role, Chris will lead the integration of new partner branches onto the FirstCall platform — ensuring every company we partner with keeps what makes it great while gaining the full support of the national platform. Chris brings over 20 years of experience in the commercial HVAC industry, previously serving as President and Co-Founder of STR Mechanical, FirstCall's first partnership in 2022. Chris holds a BS from the University of North Carolina — Charlotte.",
      "Chris is based in Charlotte, NC."
    ]
  },
  {
    id: "2026-08-03-matthew-hunt-chief-commercial-officer",
    date: "August 3, 2026",
    isoDate: "2026-08-03",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Matthew Hunt Named Chief Commercial Officer",
    summary: "FirstCall has promoted Matthew Hunt to Chief Commercial Officer. Matthew joined FirstCall in 2024 as Group President and previously founded C2H Air and Electric.",
    body: [
      "We are excited to announce that Matthew Hunt has been named Chief Commercial Officer.",
      "Matthew joined FirstCall in 2024 as Group President, overseeing operations for Georgia, Florida, and Texas. As Chief Commercial Officer, Matthew will lead commercial strategy across the FirstCall platform — deepening relationships with our customers and helping our partner branches grow. Matthew brings 20+ years of experience in commercial HVAC and electrical contracting. Prior to FirstCall, he was President and Founder of C2H Air and Electric, which partnered with FirstCall in 2024. Matthew is a licensed Professional Engineer and holds a BS in Mechanical Engineering from the Georgia Institute of Technology.",
      "Matthew is based in Atlanta, GA."
    ]
  },
  {
    id: "2026-07-27-mike-hadrick-regional-vp-central",
    date: "July 27, 2026",
    isoDate: "2026-07-27",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Mike Hadrick Joins FirstCall as Regional Vice President, Central",
    summary: "Mike Hadrick joins FirstCall as Regional Vice President, Central, bringing 25+ years of HVAC, refrigeration, and industrial service leadership from Smart Care, Schindler, Siemens, and York International.",
    body: [
      "We are excited to welcome Mike Hadrick as our Regional Vice President, Central.",
      "Mike brings more than 25 years of operations and service leadership experience across HVAC, refrigeration, and industrial services. He joins FirstCall from Smart Care, a nationwide leader in commercial foodservice, refrigeration, and HVAC services, where he served as Vice President of Operations and previously as Vice President of Service for the West. Prior to Smart Care, Mike was Vice President of Schindler's Large Projects Division for the South, and earlier held general management roles at Siemens and led the P&L of York International's Chicago District HVAC service business. Across every stop, Mike has built a reputation for disciplined service operations, strong field cultures, and consistent delivery for customers.",
      "Mike attended Purdue University and is based in Houston, TX."
    ]
  },
  {
    id: "2026-07-20-lee-guill-regional-vp-northeast",
    date: "July 20, 2026",
    isoDate: "2026-07-20",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Lee Guill Joins FirstCall as Regional Vice President, Northeast",
    summary: "Lee Guill joins FirstCall as Regional Vice President, Northeast, bringing 25+ years scaling building technology and services businesses at Schneider Electric, Kirlin Group, and Johnson Controls.",
    body: [
      "We are excited to welcome Lee Guill as our Regional Vice President, Northeast.",
      "Lee brings more than 25 years of experience scaling building technology and services businesses, with deep expertise across HVAC/MEP, building automation, security, fire/life safety, and federal markets. Most recently, Lee led Schneider Electric's national Digital Buildings Security business, managing more than 400 employees and contractors across all 50 states. Previously, he was Executive Vice President — Eastern US at Kirlin Group, where he managed a construction unit and national service organization and positioned a business unit for a successful acquisition. Lee's career also includes senior leadership roles at Johnson Controls, Southland Industries, and Versar, where he led post-acquisition integrations, carve-outs, and major federal contract wins including a national FAA program.",
      "Lee is a graduate of the Virginia Military Institute with a BS in Mechanical Engineering. He is based in Reston, VA."
    ]
  },
  {
    id: "2026-07-13-angela-collins-regional-vp-southeast",
    date: "July 13, 2026",
    isoDate: "2026-07-13",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Angela Collins Joins FirstCall as Regional Vice President, Southeast",
    summary: "Angela Collins joins FirstCall as Regional Vice President, Southeast, bringing 25+ years of commercial HVAC/R experience including leadership roles at Climate Pros, CoolSys, and Comfort Systems USA.",
    body: [
      "We are excited to welcome Angela Collins as our Regional Vice President, Southeast.",
      "Angela brings more than 25 years of experience in the commercial HVAC/R industry, with a proven track record of driving revenue growth, building high-performing sales teams, and leading complex multi-region operations. She joins FirstCall from Climate Pros, where she led Northeast regional sales strategy for a multi-location HVAC/R platform. Previously, as Divisional Vice President at CoolSys Light Commercial Solutions, Angela significantly grew the division's revenue while expanding EBITDA margins. Before that, she spent six years as Regional Service Vice President at Comfort Systems USA, growing regional revenue and more than doubling operating income. Angela's earlier career includes leadership roles at Johnson Controls and Trane, and she was featured in Contracting Business Magazine's \"Contractors to Watch.\"",
      "Angela is a LEED Green Associate."
    ]
  },
  {
    id: "2026-07-06-jeff-holland-president-coo",
    date: "July 6, 2026",
    isoDate: "2026-07-06",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Jeff Holland Joins FirstCall as President and Chief Operating Officer",
    summary: "Jeff Holland joins FirstCall as President and Chief Operating Officer, bringing 30+ years of leadership scaling multi-site commercial services businesses, most recently at Convergint Technologies.",
    body: [
      "We are excited to welcome Jeff Holland as our President and Chief Operating Officer.",
      "Jeff brings more than 30 years of leadership experience building and scaling multi-site, field-intensive commercial services businesses. He joins FirstCall from Convergint Technologies, where he served as Senior Vice President of U.S. Eastern Operations, leading the company's top-performing U.S. operating P&L — an organization spanning nearly 50 field locations across 27 states. During his tenure, Convergint grew many times over and earned the industry's #1 systems integrator ranking for eight consecutive years. Prior to Convergint, Jeff was President and equity owner of Vision Security Technologies, where he led the company's turnaround and successfully exited the business in 2015. Jeff began his career in banking and financial services, co-founding and successfully exiting multiple operating companies.",
      "Jeff is based in Birmingham, AL."
    ]
  },
  {
    id: "2026-06-05-comfort-indoor-solutions",
    date: "June 5, 2026",
    isoDate: "2026-06-05",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with CIS to Expand into Illinois",
    summary: "FirstCall has partnered with Comfort Indoor Solutions (CIS), a commercial HVAC services company based in the Chicago metro area, extending FirstCall's platform into Illinois.",
    body: [
      "FirstCall Group (\"FirstCall\"), a leading commercial services company, has partnered with Comfort Indoor Solutions (\"CIS\"), a commercial HVAC services company based in the Chicago metro area.",
      "Founded by Ira Katz, Comfort Indoor Solutions provides HVAC service, maintenance, and installation to commercial clients across the greater Chicagoland area. Phil Scarimbolo, co-owner, will continue to oversee day-to-day operations and spearhead FirstCall's growth in the Chicago region.",
      "Evan Eachus, CEO of FirstCall, said, “We're excited to welcome the Comfort Indoor Solutions team to FirstCall. CIS has built a strong reputation for honest, reliable service in the Chicago market. We believe the FirstCall partnership will accelerate the company's growth in the region and provide fantastic career opportunities for the team.”"
    ]
  },
  {
    id: "2025-11-17-optimum-air-solutions",
    date: "November 17, 2025",
    isoDate: "2025-11-17",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Optimum Air Solutions",
    summary: "FirstCall has partnered with Optimum Air Solutions, a commercial HVAC services company based in New Orleans, Louisiana, founded by Kyle Marinovich in 2017.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Optimum Air Solutions, a commercial HVAC services company based in New Orleans, Louisiana.",
      "Kyle Marinovich founded Optimum Air Solutions in 2017, after almost two decades of experience in the HVAC and energy industries. Optimum Air Solutions serves commercial, industrial, and oil and gas clients across Louisiana, Mississippi, and Alabama. Kyle Marinovich will continue to oversee day-to-day operations and spearhead FirstCall's growth in the Gulf Coast region.",
      "Evan Eachus, CEO of FirstCall said, “We are excited to welcome Kyle and the whole Optimum team to FirstCall. Kyle has quickly built Optimum into a leading player in the New Orleans market. We believe the FirstCall partnership will further accelerate the company's growth in the region and provide fantastic career opportunities for the team.”"
    ]
  },
  {
    id: "2025-08-18-cls-facility-services",
    date: "August 18, 2025",
    isoDate: "2025-08-18",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with CLS",
    summary: "FirstCall has partnered with CLS Facility Services, a Cleveland-based facilities management company with over 50 years of experience serving national customers.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with CLS Facility Services, a facilities management company based in Cleveland, OH.",
      "For over 50 years, CLS Facility Services has provided industry-leading facility management and maintenance services to industries across the country. CLS offers a national network of proven and certified vendors and contractors across multiple industries.",
      "Evan Eachus, CEO of FirstCall said, “We're excited to partner with the CLS team. CLS has extensive experience serving national customers across the country. We're thrilled to partner with Bill, Rob, and the rest of the team to continue to grow CLS and to better serve strategic accounts across the FirstCall network.”"
    ]
  },
  {
    id: "2025-08-12-lc-anderson",
    date: "August 12, 2025",
    isoDate: "2025-08-12",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with LC Anderson",
    summary: "LC Anderson, a premier provider of commercial HVACR solutions in Eastern Massachusetts since 1943, has joined forces with FirstCall Mechanical.",
    body: [
      "LC Anderson, a premier provider of commercial HVACR solutions in Eastern Massachusetts, announced today that it has joined forces with FirstCall Mechanical, a leading commercial and industrial services company. This strategic partnership positions LC Anderson to expand its capabilities, invest in growth, and continue delivering the exceptional service and expertise that customers have come to trust since 1943.",
      "LC Anderson will retain its name and continue operating under its current leadership team, building on its strong reputation for keeping clients focused on their business—not their buildings.",
      "“This is an exciting milestone for LC Anderson,” said Karl Hudson, Co-President. “Partnering with FirstCall gives us access to resources and expertise that will help us grow, invest in our team, and enhance the value we bring to our customers. What won't change is our unwavering commitment to problem-solving, reliability, and delivering the right solutions for our clients.”",
      "Evan Eachus, CEO of FirstCall Mechanical, added, “LC Anderson is a well-respected name in the commercial HVACR industry, with a proven track record across life sciences, healthcare, private education, and manufacturing. We're thrilled to welcome the LC Anderson team to FirstCall and look forward to building on their legacy together.”",
      "The partnership will enable LC Anderson to strengthen its service offerings, expand career opportunities for employees, and accelerate growth in its target markets. Customers will continue to work with the same trusted team members and receive the same high-quality service they've come to expect—now with the added support of a national network of resources.",
      "About LC Anderson",
      "Founded in 1943, LC Anderson is a leading commercial HVACR contractor serving Eastern Massachusetts. Known for its problem-solving expertise, reliable service, and commitment to total customer satisfaction, LC Anderson helps clients in life sciences, healthcare, private education, and manufacturing keep their facilities running efficiently and effectively."
    ]
  },
  {
    id: "2025-04-18-kats-solutions",
    date: "April 18, 2025",
    isoDate: "2025-04-18",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with KATS Solutions",
    summary: "FirstCall has partnered with KATS Solutions, a rotating equipment service and maintenance company specializing in steam turbines, chillers, compressors, and other critical industrial systems.",
    body: [
      "FirstCall Group (\"FirstCall\"), a leading commercial and industrial services company, has partnered with KATS Solutions, a rotating equipment service and maintenance company serving customers across the United States.",
      "KATS Solutions specializes in critical mechanical maintenance, repair, and overhaul services. Founded by Mark Vitale, Ron Fox, and Shawna Vitale in 2022, KATS provides solutions for industrial customers across the country. The KATS team specializes in steam turbines, chillers, reciprocating and centrifugal compressors, T&T valves, and other industrial engineering services.",
      "Evan Eachus, CEO of FirstCall, said, “The KATS team is a highly specialized, mission-critical partner to its customers. The FirstCall partnership represents a significant opportunity to invest in KATS' growth and better serve our industrial customers. We had the opportunity to get to know the KATS team through their collaborations with our existing partner, Industrial Cooling and Applied Chillers Services (ICACS). We are excited to officially welcome Mark, Ron, and the whole KATS team to FirstCall. This is an important expansion of our applied technical services capabilities.”",
      "Mark Vitale and Ron Fox, co-CEOs of KATS, added, “We couldn't be more excited to announce the partnership with FirstCall! The resources they bring to the table will allow us to realize the full potential of the KATS team. Our core values match exactly and it feels like a perfect fit. This marks a significant milestone that will benefit our employees and our clients.”"
    ]
  },
  {
    id: "2025-03-25-charlotte-temp-controls",
    date: "March 25, 2025",
    isoDate: "2025-03-25",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Charlotte Temperature Controls to Expand NC Operations",
    summary: "FirstCall has partnered with Charlotte Temperature Controls, a family-operated commercial HVAC company serving the Charlotte metro area for over 35 years.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Charlotte Temperature Controls, a commercial HVAC services company based in Charlotte, NC.",
      "For over 35 years, CTC has provided HVAC services to commercial customers across the Charlotte metro area. Founded by Andy Starnes in 1988, CTC is family-operated under the leadership of Catherine Aldridge, who will continue to oversee day-to-day operations. CTC's HVAC services offering will complement FirstCall's existing HVAC services in the region through STR Mechanical.",
      "Evan Eachus, CEO of FirstCall, said, “Over nearly 4 decades, CTC has built a reputation in both the North and South Carolina markets. We believe the FirstCall partnership will bolster our ability to serve our customers across the Carolinas. We are excited to welcome Catherine and the whole CTC team to FirstCall.”"
    ]
  },
  {
    id: "2025-02-21-select-environmental",
    date: "February 21, 2025",
    isoDate: "2025-02-21",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Select to Expand NY Operations",
    summary: "FirstCall has partnered with Select Environmental Systems, a Long Island commercial HVAC services company with over 50 years in the market.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Select Environmental Systems, a commercial HVAC services company based on Long Island, NY.",
      "For over 50 years, Select has provided HVAC services to commercial customers across the Long Island market. Jeff Karp will continue to oversee day-to-day operations. Select's HVAC services offering will complement FirstCall's existing chiller/HVAC services in the region through ICACS.",
      "Evan Eachus, CEO of FirstCall, said, “Since 1980, Jeff has grown the business and established a stellar reputation with commercial customers and key existing FirstCall customers across New York. We believe the FirstCall partnership will bolster our ability to serve our customers across the region. We are excited to welcome Jeff and the whole Select team to FirstCall.”"
    ]
  },
  {
    id: "2024-11-25-kenyon-kpi-tampa",
    date: "November 25, 2024",
    isoDate: "2024-11-25",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Kenyon & Partners, KPI Engineering to Expand Tampa Operations",
    summary: "FirstCall has partnered with Kenyon & Partners and KPI Engineering in Tampa, FL, extending the company's reach in the central Florida commercial market.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Kenyon & Partners, a commercial and industrial HVAC services company, and KPI Engineering, a commercial engineering services company, based in Tampa, FL.",
      "For nearly 25 years, Kenyon has provided HVAC services to education, industrial, and commercial customers across the Tampa market. Dean Kenyon will continue to oversee day-to-day operations. Kenyon's HVAC services offering will complement FirstCall's existing HVAC services in the region through Mecon.",
      "Evan Eachus, CEO of FirstCall, said, “Over his 20+ years of ownership, Dean Kenyon has grown the business and established a stellar reputation with education customers in the Tampa market. We believe the FirstCall partnership will bolster our ability to serve our customers across the region. We are excited to welcome Dean and the whole Kenyon and KPI team to FirstCall.”"
    ]
  },
  {
    id: "2024-10-03-comfortrol",
    date: "October 3, 2024",
    isoDate: "2024-10-03",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Comfortrol to Expand Columbus Operations",
    summary: "FirstCall has partnered with Comfortrol, a nearly 60-year-old commercial and industrial HVAC services company based in Columbus, OH.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Comfortrol, a commercial and industrial HVAC services company based in Columbus, OH.",
      "For nearly 60 years, Comfortrol has provided HVAC services to industrial, distribution center, and commercial customers across the Columbus market. Mike Balistreri will continue to oversee day-to-day operations. Comfortrol's HVAC services offering will complement FirstCall's existing HVAC and plumbing services in the region.",
      "Evan Eachus, CEO of FirstCall, said, “Over his 36 years of ownership, Mike Kimmet has grown the business and established a stellar reputation in the Columbus market. We believe the FirstCall partnership will bolster our ability to serve our customers across the region. We are excited to welcome Mike Kimmet, Mike Balistreri, and the whole Comfortrol team to FirstCall.”"
    ]
  },
  {
    id: "2024-09-16-icacs-industrial-cooling",
    date: "September 16, 2024",
    isoDate: "2024-09-16",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Industrial Cooling to Expand Chiller Services",
    summary: "FirstCall has partnered with Industrial Cooling Applied Chiller Services (ICACS), a specialty services company focused on large tonnage chiller services and controls.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Industrial Cooling Applied Chiller Services (ICACS), a services company focused on large tonnage chiller services.",
      "ICACS specializes in large tonnage chiller service and controls for commercial office towers, industrial facilities, public utilities, hospital systems, and universities. Founded by Vito Costanza, ICACS and its long-tenured employees are some of the most respected service providers in the country for this specialty. Vito Costanza, President, and Dominic DiDonna, Vice President, will continue to oversee day-to-day operations and the growth of ICACS into the future.",
      "Evan Eachus, CEO of FirstCall, said, “We are thrilled to partner with Vito, Dom, and the whole team at ICACS. The ICACS chiller service and controls offering is 'best-in-class,' and we are excited to expand ICACS's chiller offering across FirstCall's industrial customer network.”"
    ]
  },
  {
    id: "2024-07-16-starr-electrical",
    date: "July 16, 2024",
    isoDate: "2024-07-16",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Starr to Bolster Electrical Capabilities in Georgia",
    summary: "FirstCall has partnered with Starr Electrical, a 75+ year old commercial electrical services company based in Macon, GA.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Starr Electrical, a commercial electrical services company based in Macon, GA.",
      "Founded in 1947, Starr has a 75+ year history of providing electrical services to commercial and education customers in middle Georgia. Starr's electrical services will complement FirstCall's existing HVAC services in the region through Conditioned Air.",
      "Evan Eachus, CEO of FirstCall, said, “We are thrilled to welcome the Starr team to FirstCall. Joe Starr, Mark Allen, and Troy Mann have fostered a stellar reputation in Macon, and we are eager to expand our electrical capability offering to our customers across Georgia.”"
    ]
  },
  {
    id: "2024-03-12-c2h-air-electric",
    date: "March 12, 2024",
    isoDate: "2024-03-12",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with C2H to Scale Georgia Operations",
    summary: "FirstCall has partnered with C2H air and electric, an Atlanta-based commercial HVAC services company with operations in Georgia and Tampa, FL.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with C2H air and electric, a commercial HVAC services company based in Atlanta, GA with operations in Georgia and Tampa, FL.",
      "C2H was founded in 2013 and provides HVAC services and installations to commercial customers across the Atlanta metro area. Matthew Hunt, co-owner and President of C2H, will continue to oversee operations in Atlanta in partnership with his co-owners Matt Dorough and Charles Colston. Evan Eachus, CEO of FirstCall, said, “In just 10 years, Matthew, Matt, and Charlie have scaled C2H to become a leading HVAC provider in Atlanta, with further room to grow with this partnership. We are excited to welcome Matthew and his terrific team to FirstCall”."
    ]
  },
  {
    id: "2024-03-01-tim-riedel-board",
    date: "March 1, 2024",
    isoDate: "2024-03-01",
    category: "company",
    categoryLabel: "Board",
    headline: "Tim Riedel Joins FirstCall Board of Directors",
    summary: "Tim Riedel, former President and COO of ServiceLogic, joins the FirstCall Board of Directors.",
    body: [
      "We are excited to welcome Tim Riedel to our Board of Directors.",
      "Tim is an experienced leader in the commercial HVAC and building services industry. Tim previously served as the President and Chief Operating Officer of ServiceLogic, the largest privately held HVAC and mechanical company in the United States. During his 15 year tenure at ServiceLogic and its subsidiaries, Tim helped scale ServiceLogic nationally and led its acquisitions and integrations program. Prior to ServiceLogic, Tim held management roles for the building systems division of Siemens Technologies."
    ]
  },
  {
    id: "2024-02-19-mecon",
    date: "February 19, 2024",
    isoDate: "2024-02-19",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Mecon, Inc. to Expand Florida Operations",
    summary: "FirstCall has partnered with Mecon, Inc., a commercial HVAC services company based in Clearwater, Florida, serving the Tampa and Orlando markets since 1974.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with Mecon, Inc., a commercial HVAC services company based in Clearwater, Florida.",
      "Mecon was founded in 1974 and provides commercial building services to commercial and industrial customers across Central Florida. Brian Flynn, co-owner and general manager of Mecon, will continue to lead services in the region going forward.",
      "Evan Eachus, CEO of FirstCall, said, “We are excited to partner with Brian to grow our operations in the greater Tampa and Orlando markets. Brian leads a terrific team and culture and we are eager to support his growth going forward.”"
    ]
  },
  {
    id: "2024-01-01-kay-stroman-chro",
    date: "January 1, 2024",
    isoDate: "2024-01-01",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Kay Stroman Joins as CHRO",
    summary: "Kay Stroman joins FirstCall as Chief Human Resources Officer, bringing 35+ years of HR experience including roles at Headspring and Silvercar.",
    body: [
      "We are excited to welcome Kay Stroman as our Chief Human Resources Officer.",
      "Kay has over 35 years of experience in human resources, spanning key HR disciplines at all stages of an organization's growth. Prior to joining FirstCall, Kay served as Interim Chief People Officer of Austin based technology consulting firm, Headspring, until its acquisition by Accenture. Previously, Kay was on the founding executive team of Silvercar, Inc, a fast growing rental car company acquired by Audi in 2017.",
      "Kay is based in Austin, TX."
    ]
  },
  {
    id: "2023-12-01-starnes-virginia",
    date: "December 1, 2023",
    isoDate: "2023-12-01",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Starnes Heating and Cooling to Expand Virginia Operations",
    summary: "FirstCall has acquired Starnes Heating and Cooling, a commercial HVAC services company in Lebanon, Virginia, serving healthcare and education customers since 1975.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has acquired Starnes Heating and Cooling, a commercial HVAC services company based in Lebanon, Virginia.",
      "Starnes was founded in 1975 and provides HVAC service and project support to healthcare facilities, school systems, and universities across Western Virginia and Eastern Tennessee. Starnes will be supported by the STR Mechanical team led by our Regional Vice President Chris Landreth.",
      "Evan Eachus, CEO of FirstCall, said, “We are excited to partner with Les Hale and Jody Bailey to deliver exceptional service to our customers across the region. FirstCall now has operations across Virginia in Virginia Beach, Richmond, and Lebanon. We are also thrilled to welcome the Starnes employees to our comprehensive benefits program and training academy.”"
    ]
  },
  {
    id: "2023-11-21-rw-mechanical-asheville",
    date: "November 21, 2023",
    isoDate: "2023-11-21",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with R&W, Inc to Expand North Carolina Operations",
    summary: "FirstCall has acquired R&W, Inc, a commercial HVAC services company based in Asheville, North Carolina, founded in 1958.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has acquired R&W, Inc, a commercial HVAC services company based in Asheville, North Carolina.",
      "R&W was founded in 1958 and provides HVAC service and project support to commercial and industrial facilities across Western North Carolina. R&W will be supported by the STR Mechanical team led by our Regional Vice President Chris Landreth.",
      "Evan Eachus, CEO of FirstCall, said, “We are excited to partner with Stuart Smith to continue to grow R&W in the Asheville area. This is a great expansion of our Carolinas network, which now has branches in Charlotte, Raleigh, Greenville, and Asheville.”"
    ]
  },
  {
    id: "2023-08-16-conditioned-air-macon",
    date: "August 16, 2023",
    isoDate: "2023-08-16",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with Conditioned Air to Expand in Georgia",
    summary: "FirstCall has acquired Conditioned Air, a Macon-based commercial HVAC services company founded in 1938.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has acquired Conditioned Air, a commercial HVAC services company based in Macon, Georgia.",
      "Conditioned Air was founded in 1938 and provides HVAC service and project support to universities, school systems, and commercial customers across Middle Georgia. Albert McKay, Jr, the family owner of Conditioned Air, will be transitioning to retirement and will be formally succeeded by Wes Herndon, a tenured operational leader at Conditioned Air.",
      "Evan Eachus, CEO of FirstCall, said, “We are thrilled to partner with the Conditioned Air team. The McKay family built a terrific company and culture in Macon – and we are humbled to carry it forward. We are excited to continue to serve our Middle Georgia customers while increasing the healthcare coverage of our employees, introducing new training opportunities, and additional sales resources.”"
    ]
  },
  {
    id: "2023-07-15-firstcall-dallas-expansion",
    date: "July 15, 2023",
    isoDate: "2023-07-15",
    category: "expansion",
    categoryLabel: "Expansion",
    headline: "FirstCall Expands in Dallas, Texas",
    summary: "FirstCall has expanded its operations in Dallas-Fort Worth with the addition of Chad Lacy as Director of Operations for North Texas.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has announced the expansion of its operations in Dallas-Fort Worth. FirstCall has hired Chad Lacy as Director of Operation for North Texas. Chad Lacy joins FirstCall from Texas AirSystems, where he was the Service Operations Manager for the Dallas-Fort Worth market.",
      "Evan Eachus, CEO of FirstCall, said, “We are thrilled to partner with Chad Lacy to establish our operations in North Texas. We are already servicing existing FirstCall customers from other regions and we are excited to expand further in coming months.”"
    ]
  },
  {
    id: "2023-05-05-str-greenville",
    date: "May 5, 2023",
    isoDate: "2023-05-05",
    category: "expansion",
    categoryLabel: "Expansion",
    headline: "FirstCall Expands STR Mechanical into Greenville, South Carolina",
    summary: "FirstCall has acquired Advance Heating and Air in Greenville, South Carolina, expanding STR Mechanical's regional footprint.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has acquired Advance Heating and Air (\"Advance\") in Greenville, South Carolina. The Advance team will now operate as STR Mechanical in Greenville, South Carolina.",
      "Evan Eachus, CEO of FirstCall, said, “We are excited to expand STR Mechanical into Greenville. For many years, we have serviced key accounts from our Charlotte hub. We are thrilled to build our local technician presence, offer expanded healthcare coverage to the Advance employees, and provide even faster response times to our local accounts.”"
    ]
  },
  {
    id: "2023-02-03-timco-georgia",
    date: "February 3, 2023",
    isoDate: "2023-02-03",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with TimCo Heating and Air to Establish Presence in Georgia",
    summary: "FirstCall has partnered with TimCo Heating and Air, a specialty HVAC services company for logistics facilities based in Buford, Georgia.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with TimCo Heating and Air (\"TimCo\"), a commercial HVAC services company based in Buford, Georgia.",
      "TimCo was founded in 1998 and provides specialized HVAC services for logistics facilities across the state. TimCo has long-term relationships with the leading commercial management companies and excels in planned maintenance for distribution centers.",
      "Evan Eachus, CEO of FirstCall, said, “We are thrilled to partner with Mike Timpson to continue to grow TimCo in Georgia. TimCo is a true partner to the facilities it services.”"
    ]
  },
  {
    id: "2023-01-17-brian-kelly-cfo",
    date: "January 17, 2023",
    isoDate: "2023-01-17",
    category: "company",
    categoryLabel: "Leadership",
    headline: "Brian Kelly Joins as FirstCall CFO",
    summary: "Brian Kelly joins FirstCall as Chief Financial Officer, bringing 25+ years of corporate finance experience including CFO roles at United PF Management and Kendra Scott Design.",
    body: [
      "We are excited to welcome Brian Kelly as our Chief Financial Officer.",
      "Brian has over 25 years of corporate finance experience, including over 10 years as CFO of private equity portfolio companies. Brian has extensive experience in high growth companies across numerous industries, leading back-office operations through periods of rapid expansion and transformation. Before joining FirstCall, Brian served as CFO of United PF Management, a leading Planet Fitness franchisee group. Prior to that, Brian served as CFO of Kendra Scott Design, a high-growth consumer-retail company.",
      "Brian is based in Austin, TX."
    ]
  },
  {
    id: "2023-01-01-ashish-achlerkar-board",
    date: "January 1, 2023",
    isoDate: "2023-01-01",
    category: "company",
    categoryLabel: "Board",
    headline: "Ashish Achlerkar Joins FirstCall Board of Directors",
    summary: "Ashish Achlerkar, founder and Executive Chairman of NearU, joins the FirstCall Board of Directors.",
    body: [
      "We are excited to welcome Ashish Achlerkar to our Board of Directors.",
      "Ashish is an experienced leader and founder in the services industry. Ashish founded NearU, a leading provider of HVAC, plumbing, and electrical home services, in 2018. Under Ashish's leadership as CEO, NearU scaled to a platform with 24 market leading brands across the country. Over the course of this growth, NearU maintained its focus on advancing skilled trades and fostering a people-centric culture. Today, Ashish serves as the Executive Chairman of the Board of NearU."
    ]
  },
  {
    id: "2022-10-07-str-mechanical",
    date: "October 7, 2022",
    isoDate: "2022-10-07",
    category: "acquisition",
    categoryLabel: "Partnership",
    headline: "FirstCall Partners with STR Mechanical to Establish Presence in North Carolina and Virginia",
    summary: "FirstCall has partnered with STR Mechanical, a commercial and industrial HVAC services company based in Charlotte, NC with branches across the Carolinas and Virginia.",
    body: [
      "FirstCall Mechanical Group (\"FirstCall\"), a leading commercial services company, has partnered with STR Mechanical, a commercial and industrial HVAC services company based in Charlotte, North Carolina.",
      "STR Mechanical was founded in 2006 and has long-standing relationships with industrial customers, school districts, universities, and healthcare facilities across the region. STR has branches in Charlotte, Raleigh, and Virginia Beach.",
      "Evan Eachus, CEO of FirstCall, said, “We are excited to partner with the STR leadership team to continue to provide terrific service and project execution for our customers and career opportunities for our employees.”"
    ]
  }
];
