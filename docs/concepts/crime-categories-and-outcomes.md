---
sidebar_position: 2
description: Complete reference for the 15 crime category URL slugs and all 28 police and court outcome category codes.
---
# Crime categories and outcomes
This page provides the canonical reference for all 15 crime category URL slugs and all 28 police and court outcome categories returned across the UK Police Data API.

## Crime categories
Pass any of the `url` slugs below as `{category}` in [`/api/crimes-street/{category}`](/docs/reference/crimes/street-level-crimes) or as the `category` query parameter in [`/api/crimes-no-location`](/docs/reference/crimes/crimes-no-location). To fetch the active list dynamically for a specific month, call [`GET /api/crime-categories`](/docs/reference/datasets/crime-categories).

The following table lists all 15 crime category slugs and their meanings:

| Category `url` slug | Display `name` | What it covers |
| :--- | :--- | :--- |
| `all-crime` | All crime | Selector slug that returns every crime category and anti-social behaviour incident in a single call |
| `anti-social-behaviour` | Anti-social behaviour | Personal, environmental, and nuisance anti-social behaviour incidents, which don't carry a `persistent_id` or `outcome_status` |
| `bicycle-theft` | Bicycle theft | Taking a pedal cycle without consent or authority |
| `burglary` | Burglary | Entering a home, outbuilding, or commercial premises as a trespasser to steal or commit damage |
| `criminal-damage-arson` | Criminal damage and arson | Intentional or reckless destruction or damage to property, vehicles, or buildings, including arson |
| `drugs` | Drugs | Possession, trafficking, or production of controlled drugs |
| `other-theft` | Other theft | Theft by an employee, blackmail, making off without payment, and non-vehicle thefts not covered by other categories |
| `possession-of-weapons` | Possession of weapons | Possession of firearms, knives, blades, or offensive weapons in a public place |
| `public-order` | Public order | Offences causing fear, alarm, distress, affray, or violent disorder in public |
| `robbery` | Robbery | Stealing from a person or business using force or the threat of force |
| `shoplifting` | Shoplifting | Theft of goods from retail premises |
| `theft-from-the-person` | Theft from the person | Pickpocketing or snatching items directly from an individual without violence |
| `vehicle-crime` | Vehicle crime | Theft of a motor vehicle, theft from a vehicle, or vehicle interference |
| `violent-crime` | Violence and sexual offences | Assault, harassment, grievous bodily harm, homicide, and sexual offences |
| `other-crime` | Other crime | Forgery, perjury, perverting the course of justice, and miscellaneous statutory offences |

## Outcome categories
Every crime other than `anti-social-behaviour` can have one or more outcomes recorded as the investigation or court case progresses.

- On [`/api/crimes-street/{category}`](/docs/reference/crimes/street-level-crimes), [`/api/crimes-at-location`](/docs/reference/crimes/crimes-at-location), and [`/api/crimes-no-location`](/docs/reference/crimes/crimes-no-location), the `outcome_status.category` field returns the **Display `name`** string of the most recent outcome.
- On [`/api/outcomes-at-location`](/docs/reference/crimes/street-level-outcomes) and [`/api/outcomes-for-crime/{persistent_id}`](/docs/reference/crimes/outcomes-for-crime), the `category` object returns both `code` and `name`.

### Investigation and out-of-court outcomes
The following table lists the outcome codes for active investigations, no-further-action disposals, and police out-of-court resolutions:

| Outcome `code` | Display `name` | Stage |
| :--- | :--- | :--- |
| `under-investigation` | Under investigation | Active police investigation |
| `status-update-unavailable` | Status update unavailable | Force hasn't updated the investigation status yet |
| `no-further-action` | Investigation complete, no suspect identified | Closed without identifying a suspect |
| `unable-to-prosecute` | Unable to prosecute suspect | Evidential or procedural difficulties prevent prosecution |
| `formal-action-not-in-public-interest` | Formal action isn't in the public interest | Police decided formal action isn't in the public interest |
| `further-investigation-not-in-public-interest` | Further investigation isn't in the public interest | Police decided further investigation isn't in the public interest |
| `further-action-not-in-public-interest` | Further action isn't in the public interest | Police or prosecutors decided further action isn't in the public interest |
| `action-taken-by-another-organisation` | Action transferred to another organisation | Transferred to another agency or authority |
| `local-resolution` | Local resolution | Resolved through community resolution or restorative justice |
| `cautioned` | Offender given a caution | Offender admitted the offence and received a formal police caution |
| `drugs-possession-warning` | Offender given a drugs possession warning | Offender received a cannabis or khat warning |
| `penalty-notice-issued` | Offender given a penalty notice | Offender received a Penalty Notice for Disorder |

### Charge and court outcomes
The following table lists the outcome codes for charges and court results:

| Outcome `code` | Display `name` | Stage |
| :--- | :--- | :--- |
| `charged` | Suspect charged | Suspect charged to appear at court |
| `sentenced-in-another-case` | Suspect charged as part of another case | Offence taken into consideration or charged alongside another case |
| `awaiting-court-result` | Awaiting court outcome | Suspect charged and awaiting trial or sentencing |
| `sent-to-crown-court` | Defendant sent to Crown Court | Case committed from Magistrates' Court to Crown Court |
| `court-result-unavailable` | Court result unavailable | Court proceedings concluded, but the system hasn't matched the result |
| `unable-to-proceed` | Court case unable to proceed | Prosecution withdrawn or dismissed before verdict |
| `not-guilty` | Defendant found not guilty | Acquitted at court |
| `imprisoned` | Offender sent to prison | Immediate custodial sentence imposed |
| `suspended-sentence` | Offender given suspended prison sentence | Custodial sentence suspended for an operational period |
| `community-penalty` | Offender given community sentence | Community order or unpaid work requirement imposed |
| `fined` | Offender fined | Financial fine imposed by the court |
| `compensation` | Offender ordered to pay compensation | Court ordered compensation to the victim |
| `conditional-discharge` | Offender given conditional discharge | No immediate punishment unless the offender commits a further offence within a set period |
| `absolute-discharge` | Offender given absolute discharge | Conviction recorded with no penalty imposed |
| `deprived-of-property` | Offender deprived of property | Court ordered forfeiture or deprivation of property |
| `other-court-disposal` | Offender otherwise dealt with | Hospital order, bind-over, or other statutory court disposal |
