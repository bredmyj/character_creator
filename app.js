async function loadTemplate() {
  if (TEMPLATE_B64) return Uint8Array.from(atob(TEMPLATE_B64), (c) => c.charCodeAt(0));
  const res = await fetch("dc20-template.pdf");
  return new Uint8Array(await res.arrayBuffer());
}

const TEMPLATE_B64 = null; // set to null: the template is loaded from dc20-template.pdf
const steps = [
  { label: "Name & class", title: "Name and class", intro: "Enter your player name and your character's name, then pick a class, its features, and your maneuvers." },
  { label: "Attributes", title: "Set your attributes", intro: "Use the standard array, point buy, or your own numbers. Skills are chosen on the Ancestry & background page." },
  { label: "Ancestry & background", title: "Ancestry and background", intro: "Choose where your character comes from and what they did before. These lists are samples for now." },
  { label: "Gear & details", title: "Gear and final touches", intro: "Pick your gear, then describe your character's appearance and backstory. These are optional." },
  { label: "Review", title: "Review your sheet", intro: "Check everything, then download the finished sheet as a PDF." }
];

const classes = [
  { id: "barbarian", name: "Barbarian", intro: "Charges into battle with reckless abandon, trading defense for offense and drawing power from Rage." },
  { id: "champion", name: "Champion", intro: "A weapon and armor specialist who pushes past their limits and learns enemies as they fight them." },
  { id: "commander", name: "Commander", intro: "A battlefield leader who inspires allies, commands them to attack or move, and keeps them fighting." },
  { id: "hunter", name: "Hunter", intro: "A master survivalist who marks targets and uses terrain, traps, and weapons to take them down." },
  { id: "monk", name: "Monk", intro: "A martial artist who uses their body as a weapon and shifts between stances that change how they fight." },
  { id: "rogue", name: "Rogue", intro: "A skilled, evasive, and cunning class that imposes conditions on enemies, then exploits their weaknesses." }
];

const classFeatures = {
  barbarian: [
    { lv: 1, name: "Rage", text: "Spend 1 AP and 1 SP to enter Rage for 1 minute: +1 damage with Unarmed Strikes and Melee Weapons, ADV on Might Saves, and Resistance to Elemental and Physical damage." },
    { lv: 1, name: "Berserker", text: "Charge up to 2 Spaces before a Melee Attack, gain +2 AD without armor and +1 Speed, and use Might for Jump Distance." },
    { lv: 1, name: "Shattering Force (flavor)", text: "A Melee Attack that hits a structure or mundane object is a Critical Hit." },
    { lv: 2, name: "Battlecry", text: "Spend 1 AP and 1 SP to shout, giving nearby allies Resistance, extra damage, or Speed until your next turn." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ],
  champion: [
    { lv: 1, name: "Master-at-Arms", text: "Swap weapons freely each turn, learn 1 Maneuver of your choice, and once per round reduce a Maneuver's SP cost by 1." },
    { lv: 1, name: "Fighting Spirit", text: "Start combat with Brace or Advance, and once per combat regain 2 HP and 2 SP when Bloodied." },
    { lv: 1, name: "Know Your Enemy (flavor)", text: "Spend time or 1 AP to learn whether a creature's Might, Agility, PD, AD, or HP is higher, lower, or equal to yours." },
    { lv: 2, name: "Adaptive Tactics", text: "Gain a d8 Tactical Die to add to your Attacks or subtract from attacks against you." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ],
  commander: [
    { lv: 1, name: "Inspiring Presence", text: "In combat, whenever you spend SP, restore HP equal to the SP spent and divide it among allies within 5 Spaces." },
    { lv: 1, name: "Commander's Call", text: "Spend 1 AP and 1 SP to command a willing ally within 5 Spaces to Attack with ADV, Dodge, or Move." },
    { lv: 1, name: "Natural Leader (flavor)", text: "ADV on Checks to convince others you're an authority figure, and on your first Charisma Check with military groups." },
    { lv: 2, name: "Commanding Aura", text: "A 5 Space aura from which you can Bolster, Rally, or Reinforce allies." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ],
  hunter: [
    { lv: 1, name: "Hunter's Mark", text: "Spend 1 AP and 1 SP to mark a creature within 15 Spaces, gaining ADV on tracking it and on your first Martial Attack against it each turn." },
    { lv: 1, name: "Favored Terrain", text: "Choose 2 terrains, such as Coast, Desert, Forest, Mountain, or Swamp, for benefits like extra Speed or Resistance." },
    { lv: 1, name: "Bestiary (flavor)", text: "A record of creatures you've hunted, giving ADV on Checks to learn about them." },
    { lv: 2, name: "Hunter's Strike", text: "Spend 1 SP on a Weapon Attack to add an Acid, Fire, Piercing, Snare, or Toxin effect." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ],
  monk: [
    { lv: 1, name: "Monk Training", text: "Your limbs count as Natural Weapons, you gain +2 PD without armor, and Step of the Wind adds +1 Speed and Jump Distance." },
    { lv: 1, name: "Monk Stance", text: "Learn 2 stances, such as Bear, Cobra, or Wolf, and switch between them as you fight." },
    { lv: 1, name: "Meditation (flavor)", text: "A Short Rest of meditation raises the Skill Mastery of a Charisma or Intelligence Skill." },
    { lv: 2, name: "Spiritual Balance", text: "Ki Points equal your Stamina Points and are regained by spending SP. Spend them on Deflect Attack, Slow Fall, and Uncanny Dodge." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ],
  rogue: [
    { lv: 1, name: "Debilitating Strike", text: "Spend 1 SP on a Weapon Attack to force a Physical Save. On a failure, the target suffers Deafened, Exposed, Hindered, or Slowed 2." },
    { lv: 1, name: "Roguish Finesse", text: "Cunning Action gives half-Speed movement, Skill Expertise raises a Mastery limit, and Multi-Skilled gives 1 extra Skill Point." },
    { lv: 1, name: "Cypher Speech (flavor)", text: "Fluent in a Mortal Language, plus a coded speech for hiding messages in normal conversation." },
    { lv: 2, name: "Cheap Shot", text: "+1 damage on Martial Attacks against a creature that is Flanked or Prone, has a Condition other than Invisible, or that you're Hidden from." },
    { lv: 2, name: "Talent", text: "Gain 1 Talent of your choice." }
  ]
};

const maneuverGroups = ["Attack", "Defense", "Grapple", "Utility", "Heroic Actions"];
const maneuvers = [
  { id: "heroic-bash", name: "Heroic Bash", group: "Attack", cost: "1 AP + 1 SP",
    d: ["Make a Melee Martial Attack against the PD of a target within range. The target makes a Might Save against your Save DC.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "Save Failure: The target is pushed 1 Space away from you. Save Failure (each 5): The target is pushed up to 1 additional Space.", "Knock Prone: After the result, you can reduce the distance pushed by 1 Space to knock the target Prone instead. Airborne: If you push the target upward, the distance pushed is halved."],
    e: ["Increased Distance (1 SP, Repeatable): The distance pushed increases by 1 Space.", "Bowling Ball (1 SP): If the target collides with another creature, both take Collision Damage, and that creature makes a Might Save. Save Failure: The target is knocked Prone. Save Failure (each 5): The target is also pushed 1 Space away from you."] },
  { id: "savage-strike", name: "Savage Strike", group: "Attack", cost: "1 AP + 1 SP",
    d: ["Make a Martial Attack against the PD of a target within range. The target makes a Repeated Physical Save against your Save DC.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "Save Failure: The target becomes Impaired for 1 minute or begins Bleeding (your choice)."],
    e: ["Improved Bleed (1 SP, Repeatable): The target gains a stack of Bleeding.", "Improved Impaired (1 SP, Repeatable): The target gains a stack of Impaired.", "Weakened (2 SP): The target gains a stack of Weakened."] },
  { id: "sunder-strike", name: "Sunder Strike", group: "Attack", cost: "1 AP + 2 SP",
    d: ["Make a Martial Attack against the PD of a target within range. The target makes a Physical Save against your Save DC.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "Save Failure: The target gains Physical Vulnerability (1) for 1 Round."],
    e: ["Improved Vulnerability (2 SP, Repeatable): The Vulnerability increases by 1.", "Break DR (1 SP): The target doesn't benefit from PDR for the duration.", "Break Resistance (2 SP): The target doesn't benefit from Physical Resistance for the duration."] },
  { id: "swift-strike", name: "Swift Strike", group: "Attack", cost: "1 AP + 1 SP",
    d: ["Move a number of Spaces up to your Speed, and make a Melee Martial Attack against the PD of one target within your Melee Range at any point during the movement.", "Hit: The target takes the damage of your Weapon or Unarmed Strike."],
    e: ["Disengage (1 SP): This movement doesn't provoke Opportunity Attacks.", "Subsequent Strike (1 AP and 1 SP, Repeatable): Gain additional movement equal to half your Speed, and you can target an additional creature using the same Attack Check."] },
  { id: "meteor-strike", name: "Meteor Strike", group: "Attack", cost: "1 AP + 1 SP",
    d: ["Your Jump Distance increases by 2. You jump up to your Jump Distance without spending movement (if you can move), and make a Melee Martial Attack against a target within range at any point during your jump or where you land.", "Reaction: You can spend an additional 1 SP to perform this Maneuver as a Reaction to a creature being forcibly moved into a Space within your Jump Distance that is at least 1 Space above the ground."],
    e: ["Slam Down (1 SP, Repeatable): If the target is in the air, it makes a Physical Save. Save Failure: The creature is knocked downward 2 Spaces.", "Falling Strike (1 SP): The creature makes a Physical Save. Save Failure: The creature falls Prone.", "Impact Crater (1 AP + 1 SP): All creatures within 1 Space of where you land make a Physical Save. Save Failure: The creature falls Prone."] },
  { id: "cleave", name: "Cleave", group: "Attack", cost: "2 AP",
    d: ["Range: 1 Space Arc (Self). Make an Area Martial Attack against the AD of every target within range.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "Reach Weapon: You can extend the Point of Origin 1 Space away from you. The Arc must still face away from you."],
    e: ["Damage (2 SP, Repeatable): The damage increases by 1.", "Area (2 SP, Repeatable): The Arc increases by 1 Space.", "Careful Cleave (1 SP, Repeatable): You can choose 1 target in the area to avoid the Attack."] },
  { id: "whirlwind", name: "Whirlwind", group: "Attack", cost: "2 AP + 1 SP",
    d: ["Range: 1 Space Aura. Make an Area Martial Attack using a Melee Weapon or Unarmed Strike against the AD of every target within range.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "Reach Weapon: You can increase the Aura by 1 Space. When you do, you can't Attack targets within 1 Space of you."],
    e: ["Damage (2 SP, Repeatable): The damage increases by 1.", "Area (2 SP, Repeatable): The Aura increases by 1 Space.", "Vortex (2 SP, Repeatable): Each target makes a Might Save. Save Failure: The target is pushed up to 1 Space horizontally in a direction you choose, and 1 additional Space each time you use this Enhancement."] },
  { id: "pathcarver", name: "Pathcarver", group: "Attack", cost: "2 AP + 1 SP",
    d: ["Range: 4 Space Line (Self). Make an Area Martial Attack with a Melee Weapon or Unarmed Strike against the AD of every target in the Line.", "Hit: The target takes the damage of your Weapon or Unarmed Strike.", "After Attacking, you can move to any Space within 1 Space of the area without provoking Opportunity Attacks and without spending your movement. Reach Weapon: You can extend the Point of Origin 1 Space away from you, and the Line must extend away from you."],
    e: ["Damage (2 SP, Repeatable): The damage increases by 1.", "Increase Length (1 SP, Repeatable): The Line increases by 2 Spaces.", "Carved Path (2 SP, Repeatable): Each target makes a Might Save. Save Failure: The target is pushed 1 Space horizontally out of the area in a direction you choose, and 1 additional Space each time you use this Enhancement."] },
  { id: "piercing-shot", name: "Piercing Shot", group: "Attack", cost: "2 AP",
    d: ["Range: Ranged Weapon. Make an Area Martial Attack against the AD of every target within a 4 Space Line whose Point of Origin is within range. The Line must extend away from you.", "Hit: The target takes the damage of your Weapon."],
    e: ["Damage (2 SP, Repeatable): The damage increases by 1.", "Area (1 SP, Repeatable): The length of the Line increases by 3 Spaces.", "Penetrating Shot (1 SP): The Attack ignores Cover but is blocked by 6 inches of wood or soft earth, or 1 inch of metal or rock."] },
  { id: "volley", name: "Volley", group: "Attack", cost: "2 AP",
    d: ["Range: Ranged Weapon. Make an Area Martial Attack against the AD of every target within a 2 Space Diameter Sphere whose Point of Origin is within range.", "Hit: The target takes the damage of your Weapon."],
    e: ["Damage (2 SP, Repeatable): The damage increases by 1.", "Area (2 SP, Repeatable): The Diameter of the Sphere increases by 1 Space.", "Rain of Fire (1 SP): Targets within the area don't gain the benefits of 1/2 Cover against this Attack.", "Suppressive Fire (2 SP): Each creature makes a Charisma Save. Save Failure: The creature becomes Hindered until the end of its next turn."] },
  { id: "parry", name: "Parry", group: "Defense", cost: "1 AP",
    d: ["Range: Self (or 1 Space if wielding a Melee Weapon or Shield). Trigger: A target you can see within range (including yourself) is targeted by an Attack against its PD.", "Reaction: You grant the target a +5 bonus to its PD against this Attack."],
    e: ["Alert (1 SP): The Attacker's next Attack this turn against the target has DisADV.", "Disarm (1 SP): If the Attacker is within 1 Space of you or the target, it makes a Physical Save. Save Failure: The target drops the Weapon used for the Attack once the Attack is resolved. Save Failure (5): You gain possession of the Weapon, provided you have a free hand."] },
  { id: "brace", name: "Brace", group: "Defense", cost: "1 AP",
    d: ["Range: Self (or 1 Space if wielding a Shield). Trigger: A target you can see within range (including yourself) is targeted by an Attack against its AD.", "Reaction: You grant the target a +5 bonus to its AD against this Attack."],
    e: ["Targets (1 AP, Repeatable): You can target 1 additional creature within range that is also targeted by the same Attack.", "Grapple (1 SP): If the Attacker is within 1 Space of you, it makes a Physical Save. Save Failure: The Attacker becomes Grappled by you once the Attack is resolved."] },
  { id: "side-step", name: "Side Step", group: "Defense", cost: "1 AP",
    d: ["Range: Self. Trigger: You're targeted by an Attack.", "Reaction: You impose DisADV on the Attack against you. You can move 1 Space after the Attack, provided you stay within range of the Attack."],
    e: ["Evasion (1 SP): You gain ADV on any Saves imposed by the Attack.", "Disengage (1 SP): Movement made as part of this Maneuver doesn't provoke Opportunity Attacks.", "Slip Away (1 SP): You can move up to your Speed instead of 1 Space, and you no longer need to stay in range of the Attack."] },
  { id: "protect", name: "Protect", group: "Defense", cost: "1 AP",
    d: ["Range: 1 Space. Trigger: A target you can see within range is Hit by an Attack.", "Reaction: The damage of the Attack is shared between you and the target. The damage you take bypasses any Damage Reduction you have."],
    e: ["Targets (1 AP, Repeatable): You can target 1 additional creature within range that is also targeted by the same Attack.", "Taunt (1 SP): The attacker makes a Charisma Save. Save Failure: They're Taunted by you for 1 Round.", "Heroic Protect (2 SP): You become the target of the Attack, taking all of the damage and effects. If the Attack is accompanied by a Save, you make the Save instead of the target.", "Resistance (1 SP): You gain Resistance (Half) to any damage you take from using this Maneuver. The cost increases by 1 SP if you use Heroic Protect."] },
  { id: "endure", name: "Endure", group: "Defense", cost: "1 AP + 1 SP",
    d: ["Range: Self (or 1 Space if wielding a Shield). Trigger: A target you can see within range (including yourself) is Hit by an Attack.", "Reaction: The target takes 1 less damage from the Attack."],
    e: ["Heroic Endure (1 SP, Repeatable): The target takes 1 less damage from the Attack.", "Steadfast (1 SP): The target isn't Vulnerable to damage from the Attack.", "Repel (1 SP): After the Attack, if the Attacker is within 1 Space of you or the target, it makes a Might Save. Save Failure: The target is pushed 1 Space away. Save Failure (each 5): +1 Space pushed."] },
  { id: "resolve", name: "Resolve", group: "Defense", cost: "1 AP + 1 SP",
    d: ["Range: Self. Make a DC 10 Martial Check. Failure: You gain 1 Temp HP for 1 Round. Success: You gain 2 Temp HP for 1 Round. Success (each 5): +1 Temp HP."],
    e: ["Increased Temp HP (1 SP): You gain +2 Temp HP.", "Physical Resolve (1 SP): You gain ADV on Physical Saves for the duration.", "Mental Resolve (1 SP): You gain ADV on Mental Saves for the duration."] },
  { id: "swap", name: "Swap", group: "Defense", cost: "1 AP",
    d: ["Range: 1 Space. You swap Spaces with a willing creature within range. If you or the target provoke Opportunity Attacks as a result of the swap, those Attacks are all made against you.", "Reaction: You can spend an additional 1 SP to perform this Maneuver as a Reaction in response to a creature within 1 Space being Attacked. When you do, you also impose DisADV on the Attack against them."],
    e: ["Escape (1 SP): The target can immediately move up to its Speed after swapping Spaces.", "Seamless Swap (1 SP): Swapping Spaces doesn't provoke any Opportunity Attacks."] },
  { id: "slam", name: "Slam", group: "Grapple", cost: "1 AP",
    d: ["Range: Melee. Make a Melee Martial Attack against the target's AD.", "Hit: The target takes 1 Bludgeoning damage."],
    e: ["Multi-Slam (1 AP + 1 SP, Repeatable): This Attack targets another creature you have Grappled.", "Charging Slam (1 AP + 1 SP, Repeatable): Move up to your Speed, pulling the Grappled creatures with you. 1 Grappled creature takes additional damage equal to the number of Spaces moved.", "Wall Rake (1 AP + 1 SP, Repeatable): Slam 1 Grappled creature into a wall within 1 Space, then move up to your Speed along the wall. The target makes a Repeated Might Save. Save Failure: The target gains 1 stack of Bleeding per Space moved."] },
  { id: "restrain", name: "Restrain", group: "Grapple", cost: "1 AP + 1 SP",
    d: ["Range: Melee. Make a Martial Check against the target's Repeated Physical Save. Contest Success: The target is Restrained until the Grapple ends or it succeeds on its Repeated Save."],
    e: ["Prone (1 SP): The target also falls Prone, unless you choose to let it stay standing.", "Chokehold (2 SP): The target also can't speak or breathe until it is no longer Restrained by you."] },
  { id: "body-block", name: "Body Block", group: "Grapple", cost: "1 AP + 1 SP",
    d: ["Range: Melee. Trigger: A creature that isn't Grappled by you Hits you with an Attack.", "Reaction: Make a Martial Check against the Grappled target's Might Save. Check Success: The damage from the Attack is shared by you and the Grappled creature, and you can move the Grappled creature to any Space adjacent to you immediately afterward."],
    e: ["Switch (1 SP): After you complete the Reaction, you switch places with the Grappled target. This movement doesn't provoke Opportunity Attacks against you or the target.", "Partial Block (1 SP): Your portion of the shared damage is reduced to 0.", "Full Block (2 SP): The Grappled creature takes all of the damage from the Attack instead."] },
  { id: "throw-creature", name: "Throw Creature", group: "Grapple", cost: "Throw (1 AP)",
    d: ["Range: Melee. When you throw a creature using the Throwing rules, you can add the following Enhancements. When you do, you're considered to be performing a Maneuver. Throwing a creature ends the Grapple."],
    e: ["Increased Throw (1 SP, Repeatable): The target is thrown 1 Space further.", "Skyward (2 SP): Your throw distance isn't halved for vertical throws.", "Prone (1 SP): The target also falls Prone."] },
  { id: "recover", name: "Recover", group: "Utility", cost: "1 AP",
    d: ["Range: Self. Spend Rest Points to regain HP equal to the Rest Points spent. Make a DC 15 Martial Check. Failure: You can spend 2 Rest Points. Success: You can spend up to 3 Rest Points. Success (each 5): You can spend 1 additional Rest Point."],
    e: ["Increased Healing (1 AP or 1 SP, Repeatable): You can spend 1 additional Rest Point.", "Repeat Save (1 AP or 1 SP): You can repeat a Save against an effect you're subjected to."] },
  { id: "line-run", name: "Line Run", group: "Utility", cost: "2 AP",
    d: ["Range: Self. Move in a Line up to your Speed. Each creature within the Line must make a Martial Check contested against your Check when you attempt to move through its Space. Contest Success: You can move through the creature's Space. Contest Failure: You can't move through its Space, which stops you from moving any further."],
    e: ["Brush Past (2 SP): The Space of every creature who fails the contest isn't Difficult Terrain for this movement. You don't provoke an Opportunity Attack from them if you leave their reach as part of the same movement.", "Trample (2 SP): Every creature who fails the contest is knocked Prone."] },
  { id: "reposition", name: "Reposition", group: "Utility", cost: "1 AP + 1 SP",
    d: ["Range: Self. Make a DC 15 Martial Check. Success: You move up to twice your Speed, ignoring Difficult Terrain. Failure: You move up to your Speed, ignoring Difficult Terrain.", "Reaction: You can spend an additional 1 SP to perform this Maneuver as a Reaction at the end of a creature's Turn, moving half as much as normal."],
    e: ["Passthrough (2 SP): Each creature whose Space you attempt to move through must make a Martial Check against the result of your Martial Check. Failure: You move through their Space.", "Coordinated Movement (2 SP, Repeatable): A willing creature of your choice within 1 Space can move without spending its own movement, provided it can move and ends its movement within 1 Space of your destination."] },
  { id: "heroic-pass-through", name: "Heroic Pass Through", group: "Utility", cost: "Pass Through action",
    d: ["When you take the Pass Through action, you can add the following Enhancements. When you add an Enhancement (or perform the Action using SP), you're considered to be performing a Maneuver.", "Stamina Action: You can spend 1 SP instead of 1 AP to perform the Pass Through action."],
    e: ["Brush Past (1 SP): The creature's Space isn't considered Difficult Terrain for this movement. You don't provoke an Opportunity Attack from them if you leave their reach as part of the same movement.", "Let's Go (1 SP): If you Succeed, you can pull a willing creature within 1 Space of you to an unoccupied Space within 1 Space of the creature you pass."] },
  { id: "heroic-taunt", name: "Heroic Taunt", group: "Heroic Actions", cost: "Taunt action (1 AP)",
    d: ["Range: Taunt action (10 Spaces). When you take the Taunt action, you can add the following Enhancements. When you add an Enhancement, you're considered to be performing a Maneuver."],
    e: ["Sustained (1 SP, Sustained): The duration increases to 1 minute, but each creature makes a Repeated Save.", "Increased Range (1 SP): The range increases by 5 Spaces.", "Legendary Taunt (1 SP): Creatures other than you have Resistance (Half) to damage dealt by the Taunted targets, provided the target isn't also Taunted by those creatures.", "Mass Taunt (1 AP + 1 SP): You target each creature of your choice within 5 Spaces that can see or hear you. The cost of all other Enhancements (except Sustained) is doubled."] },
  { id: "heroic-intimidate", name: "Heroic Intimidate", group: "Heroic Actions", cost: "Intimidate action (1 AP)",
    d: ["Range: Intimidate action (10 Spaces). When you take the Intimidate action, you can add the following Enhancements. When you add an Enhancement, you're considered to be performing a Maneuver."],
    e: ["Sustained (1 SP, Sustained): The duration increases to 1 minute, but each creature makes a Repeated Save.", "Increased Range (1 SP): The range increases by 5 Spaces.", "Frightened (1 SP): Targets are Frightened instead.", "Mass Intimidate (1 AP + 1 SP): You target each creature of your choice within 5 Spaces that can see or hear you. The cost of all other Enhancements (except Sustained) is doubled."] },
  { id: "heroic-shove", name: "Heroic Shove", group: "Heroic Actions", cost: "Shove action (1 AP)",
    d: ["Range: Shove action (1 Space). When you take the Shove action, you can add the following Enhancements. When you add an Enhancement, you're considered to be performing a Maneuver."],
    e: ["Increased Push (1 SP, Repeatable): The distance pushed increases by 1 Space.", "Stand Up (1 SP): If you're Prone, you can stand up before or after making the Check without spending movement.", "Mass Shove (1 AP + 1 SP): You instead target each creature of your choice within a 1 Space Aura. The cost of all other Enhancements (except Stand Up) is doubled."] },
  { id: "heroic-extend-jump", name: "Heroic Extend Jump", group: "Heroic Actions", cost: "Extend Jump action (1 AP)",
    d: ["Range: Self. When you take the Extend Jump action, you can add the following Enhancements. Stamina Action: You can spend 1 SP instead of 1 AP to perform the Extend Jump action."],
    e: ["Instant Jump (1 SP): If performing a Standing Jump, your Jump Distances aren't halved.", "Increased Jump (1 SP, Repeatable): Your Jump Distance is increased by 2 for the Jump.", "Heroic Landing (1 SP, Repeatable): You reduce any damage from falling by 2 for the Jump."] }
];

const ancestries = [
  { id: "human", name: "Human", t: [
    "d|Attribute Increase|2|Increase one Attribute by 1, up to the Attribute Limit.",
    "d|Skill Expertise|2|Increase your Mastery Cap and Mastery Level in one Skill by 1. You can only benefit from one such Feature at a time.",
    "d|Human Resolve|1|Your Death's Door Threshold is expanded by 1.",
    "d|Undying|0|You have ADV on Saves against the Doomed Condition.",
    "e|Trade Expertise|1|Increase your Mastery Cap and Mastery Level in one Trade by 1.",
    "e|Human Determination|1|Once per Combat, give yourself ADV on an Attack Check or Spell Check while Bloodied.",
    "e|Unbreakable|1|You have ADV on Death Saves.",
    "e|Attribute Decrease|-1|Decrease one Attribute by 1, to a minimum of -2."
  ] },
  { id: "elf", name: "Elf", t: [
    "d|Elven Will|1|ADV on Checks and Saves against being Charmed and put to Sleep.",
    "d|Nimble|2|When you take the Dodge Action, you gain the benefits of the Full Dodge Action instead.",
    "d|Agile Explorer|2|You aren't affected by Difficult Terrain.",
    "d|Discerning Sight|0|ADV on Checks and Saves to see through visual illusions.",
    "e|Quick Reactions|1|While not wearing Armor, gain +1 PD.",
    "e|Peerless Sight|1|No DisADV on Attacks with a Weapon at Long Range.",
    "e|Climb Speed|1|Gain a Climb Speed equal to your Movement Speed.",
    "e|Speed Increase|2|Your Speed increases by 1 Space.",
    "e|Trade Expertise|1|Increase your Mastery Cap and Mastery Level in one Trade by 1.",
    "e|Plant Knowledge|1|ADV on Survival Checks in forests, jungles, and swamps, and on Nature Checks about plants.",
    "e|Brittle|-1|Your AD decreases by 1.",
    "e|Frail|-1|Your HP maximum decreases by 2.",
    "e|Might Decrease|-1|Decrease your Might by 1, to a minimum of -2."
  ] },
  { id: "dwarf", name: "Dwarf", t: [
    "d|Tough|1|Your HP maximum increases by 1.",
    "d|Toxic Fortitude|2|Poison Resistance (Half) and ADV on Saves against being Poisoned.",
    "d|Physically Sturdy|2|ADV on Saves against being Impaired, Deafened, or Petrified.",
    "d|Iron Stomach|0|ADV on Saves against effects that come from consuming food or liquids.",
    "e|Thick-Skinned|1|While not wearing Armor, gain +1 AD.",
    "e|Natural Combatant|1|Combat Training with Heavy Armor and All Shields.",
    "e|Stone Blood|1|ADV on Saves against Bleeding. Spend 1 AP to end Bleeding on yourself.",
    "e|Minor Tremorsense|1|You have Tremorsense 3 Spaces.",
    "e|Stubborn|2|ADV on Saves against being Taunted and against being forcibly moved.",
    "e|Trade Expertise|1|Increase your Mastery Cap and Mastery Level in one Crafting or Services Trade by 1.",
    "e|Earthen Knowledge|1|ADV on Survival Checks in mountainous and underground areas, and on Nature Checks about rocks, soil, crystals, and gems.",
    "e|Charisma Decrease|-1|Decrease your Charisma by 1, to a minimum of -2.",
    "e|Short-Legged|-1|Your Speed decreases by 1 Space."
  ] },
  { id: "halfling", name: "Halfling", t: [
    "d|Small-Sized|-1|Your Size is Small.",
    "d|Elusive|2|When you take the Disengage Action, you gain the benefits of the Full Disengage Action.",
    "d|Halfling Bravery|2|ADV on Saves against being Frightened, Intimidated, or Terrified.",
    "d|Halfling Endurance|1|You have Exhaustion Resistance.",
    "d|Deft Footwork|1|You can move through the space of a hostile creature one size larger than you as if it were Difficult Terrain.",
    "d|Beast Whisperer|0|You can speak to Beasts in a limited manner, understanding simple words and emotions.",
    "e|Beast Insight|1|You understand Beasts' noises and behaviors in a limited way, but they gain nothing in return.",
    "e|Burst of Bravery|1|Once per Combat, end the Frightened, Intimidated, or Terrified Condition on yourself for free.",
    "e|Trade Expertise|1|Increase your Mastery Cap and Mastery Level in one Trade by 1.",
    "e|Critter Knowledge|1|ADV on Nature, Survival, and Animal Checks involving Small or smaller creatures.",
    "e|Brittle|-1|Your AD decreases by 1.",
    "e|Intelligence Decrease|-1|Decrease your Intelligence by 1, to a minimum of -2.",
    "e|Short-Legged|-1|Your Speed decreases by 1 Space."
  ] },
  { id: "gnome", name: "Gnome", t: [
    "d|Small-Sized|-1|Your Size is Small.",
    "d|Escape Artist|2|ADV on Checks and Saves to avoid or escape being Grappled or Restrained.",
    "d|Magnified Vision|1|ADV on Investigation Checks made on something you're holding or touching.",
    "d|Mental Clarity|2|ADV on Saves against being Dazed or Stunned.",
    "d|Strong-Minded|1|You have Psychic Resistance (1).",
    "d|Predict Weather|0|You can tell the weather in the next hour within 1 mile of you, without DisADV from natural weather.",
    "e|Mana Increase|1|Your MP maximum increases by 1.",
    "e|Trapper|1|ADV on Investigation Checks to spot Traps and on Trickery Checks to hide Traps.",
    "e|Lightning Insulation|2|You have Lightning Resistance (Half) and can't be struck by natural lightning.",
    "e|Trade Expertise|1|Increase your Mastery Cap and Mastery Level in one Crafting or Subterfuge Trade by 1.",
    "e|Storm Knowledge|1|ADV on Survival Checks in rainy, snowy, or stormy areas, and on Knowledge Checks about rain, snow, and storms.",
    "e|Agility Decrease|-1|Decrease your Agility by 1, to a minimum of -2.",
    "e|Short-Legged|-1|Your Speed decreases by 1 Space."
  ] },
  { id: "orc", name: "Orc", t: [
    "d|Cursed Mind|-1|You have Psychic Vulnerability (1).",
    "d|Orc Rush|2|Once per Combat, spend 1 AP to gain Temp HP equal to your Prime Modifier when you willingly move toward an enemy.",
    "d|Tough|1|Your HP maximum increases by 1.",
    "d|Brutal Strikes|2|You deal +1 damage when you score a Brutal or Critical Hit with a Melee Weapon or Unarmed Strike.",
    "d|Orcish Resolve|1|You gain 1 additional AP while on Death's Door.",
    "d|Already Cursed|0|ADV on Saves against Curses.",
    "e|Intimidating Shout|2|Once per Combat, spend 1 AP to force creatures within 5 Spaces to make a Charisma Save. Failure: They're Hindered on their next Attack Check or Spell Attack.",
    "e|Orc Dash|1|Once per Combat, use your Minor Action to move, as long as that movement is toward an enemy.",
    "e|Finishing Blow|1|You deal +1 damage to creatures who are Well-Bloodied.",
    "e|Imposing Presence|1|Once per Combat, when a creature attacks you, force it to make a Charisma Save. Failure: It must choose a new target.",
    "e|Provocation|-1|You have DisADV on Checks and Saves against being Taunted.",
    "e|Reckless|-1|Your PD decreases by 1."
  ] },
  { id: "dragonborn", name: "Dragonborn", t: [
    "d|Darkvision|1|You have Darkvision 10 Spaces.",
    "d|Draconic Resistance|2|You have Resistance (Half) to your Draconic damage type.",
    "d|Draconic Breath Weapon|2|Spend 2 AP to exhale an Area or Focused breath attack. Usable once per Long Rest, and regained when you roll Initiative.",
    "d|Reptilian Superiority|0|ADV on Intimidation Checks against reptilian creatures of Medium Size or smaller.",
    "e|Mana Increase|1|Your MP maximum increases by 1.",
    "e|Thick-Skinned|1|While not wearing Armor, gain +1 AD.",
    "e|Second Breath|2|Requires Draconic Breath Weapon. Use it twice per Combat, and spend extra uses to boost its damage.",
    "e|Concussive Breath|1|Requires Draconic Breath Weapon. Targets make a Physical Save, and failures are pushed away from you.",
    "e|Draconic Affinity|1|When you take damage of your Draconic type, your next Draconic Breath Weapon deals +1 damage.",
    "e|Dying Breath|1|Requires Draconic Breath Weapon. Once per Combat on Death's Door, regain a use and use it as a free Reaction.",
    "e|Draconic Ward|1|Once per Combat when you enter Death's Door, gain 2 Temp HP. Melee attackers take 1 Draconic damage while you have it.",
    "e|Draconic Protection|1|Once per Combat, when an ally within 20 Spaces is on Death's Door, your PD and AD increase by 5 until Combat ends.",
    "e|Glide Speed|2|While not Incapacitated, glide horizontally, with Controlled Falling and Altitude Drop benefits.",
    "e|Guardian's Bond|-1|Once per Combat, when an ally within 20 Spaces enters Death's Door, you take True damage equal to your Prime Modifier."
  ] },
  { id: "giantborn", name: "Giantborn", t: [
    "d|Tough|1|Your HP maximum increases by 1.",
    "d|Powerful Build|2|You increase by 1 Size, but you occupy the Space of a creature one Size smaller.",
    "d|Unstoppable|1|ADV on Saves against being Slowed or Stunned.",
    "d|Giant's Resolve|1|While on Death's Door, you reduce all damage you take by 1.",
    "d|Unyielding Movement|0|You're immune to being Slowed 2 or higher.",
    "e|Giant's Fortitude|2|Requires Giant's Resolve. You gain Giant's Resolve benefits while Well-Bloodied.",
    "e|Strong Body|2|Once per Combat, reduce damage you take from an Attack by an amount equal to your Might or Agility.",
    "e|Mighty Hurl|1|You throw creatures 1 Space farther than normal, and objects 5 Spaces farther.",
    "e|Titanic Toss|1|ADV on Checks made to throw creatures. No DisADV on Attacks with Toss or Thrown Weapons at Long Range.",
    "e|Mighty Leap|1|You use Might instead of Agility to determine your Jump Distance and the damage you take from Falling.",
    "e|Brute|1|Once per Combat, take the Shove or Grapple Action as a Minor Action.",
    "e|Heavy Riser|-1|You spend 4 Spaces of movement to stand up from Prone.",
    "e|Clumsiness|-1|You have DisADV on Agility Checks.",
    "e|Intelligence Decrease|-1|Decrease your Intelligence by 1, to a minimum of -2."
  ] },
  { id: "angelborn", name: "Angelborn", t: [
    "d|Radiant Resistance|1|You have Resistance (Half) to Radiant damage.",
    "d|Celestial Magic|2|Learn one Divine Spell. Once per Long Rest, cast it spending 1 less MP than normal.",
    "d|Healing Touch|2|Spend 1 AP to touch a creature and make a DC 10 Spell Check. Success: Restore up to 2 HP.",
    "d|Divine Glow|0|Your body can emit Bright Light in a 5 Space radius at will.",
    "d|Pacifist|-1|You suffer a -1 penalty to all Checks and Saves during the first round of Combat.",
    "d|Umbral Weakness|-1|You have Umbral Vulnerability (1).",
    "e|Mana Increase|1|Your MP maximum increases by 1.",
    "e|Celestial Clarity|1|ADV on Saves against being Blinded or Deafened.",
    "e|Angelic Insight|1|Once per Long Rest, ADV on an Insight Check to see if someone is lying.",
    "e|Gift of the Angels|2|Once per Combat, spend 1 AP and 1 MP to heal a creature 1 HP at the start of each of its turns for 1 minute.",
    "e|Blinding Light|1|Once per Combat, spend 1 AP to make a creature within 5 Spaces Blinded on a successful Spell Check.",
    "e|Glide Speed|2|While not Incapacitated, glide horizontally, with Controlled Falling and Altitude Drop benefits."
  ] },
  { id: "fiendborn", name: "Fiendborn", t: [
    "d|Fiendish Resistance|2|You have Resistance (Half) to your Fiendish damage type.",
    "d|Fiendish Magic|2|Learn one Arcane Spell from the Destruction or Enchantment schools. Once per Long Rest, cast it spending 1 less MP than normal.",
    "d|Darkvision|1|You have Darkvision 10 Spaces.",
    "d|Light's Bane|0|Spend 1 AP to snuff out a mundane light source within 5 Spaces of you.",
    "d|Radiant Weakness|-1|You have Radiant Vulnerability (1).",
    "d|Divine Dampening|-1|You recover 1 less HP when healed from divine sources.",
    "e|Mana Increase|1|Your MP maximum increases by 1.",
    "e|Silver-Tongued|1|Once per Long Rest, ADV on an Influence Check when trying to deceive someone.",
    "e|Fiendish Aura|1|Learn the Sorcery Cantrip, choosing the energy type that matches your Fiendish Origin.",
    "e|Superior Darkvision|1|Requires Darkvision. Your Darkvision increases to 20 Spaces.",
    "e|Infernal Bravery|1|ADV on Saves against being Intimidated.",
    "e|Intimidator|1|Once per Combat, take the Intimidate Action as a Minor Action.",
    "e|Charming Gaze|1|Spend 1 AP to gaze at a creature within 10 Spaces that can see you. On a successful Spell Check, it becomes Charmed by you for 1 minute.",
    "e|Glide Speed|2|While not Incapacitated, glide horizontally, with Controlled Falling and Altitude Drop benefits."
  ] },
  { id: "beastborn", name: "Beastborn", t: [
    "g|Beastkind|0|You can understand and speak to, in a limited way, the species of Beast you're modeled after, and they understand simple words and emotions.",
    "e|Darkvision|1|You have Darkvision 10 Spaces.",
    "e|Echolocation|1|Spend 1 AP to roar, scream, or screech for Blindsight 10 Spaces until the start of your next turn. The sound carries up to 100 Spaces, and the Trait gives no benefit in an area of Silence.",
    "e|Keen Sense|1|Choose hearing, sight, or smell. You have ADV on Awareness Checks using that sense. You can take this Trait multiple times, choosing a different sense each time.",
    "e|Sunlight Sensitivity|-2|While you or your target is in sunlight, you have DisADV on Attacks and on Awareness Checks that rely on sight.",
    "e|Quick Reactions|1|While not wearing Armor, gain +1 PD.",
    "e|Climb Speed|1|You gain a Climb Speed equal to your Ground Speed.",
    "e|Spider Climb|1|Requires Climb Speed. You can walk on ceilings and vertical surfaces normally, without needing to Climb.",
    "e|Web Walk|1|You can walk along and through webs unimpeded, and you know the location of any creature in contact with the same web.",
    "e|Water Breathing|1|You can breathe underwater.",
    "e|Swim Speed|1|You gain a Swim Speed equal to your Ground Speed, and your Breath Duration increases by 3.",
    "e|Speed Increase|2|Your Speed increases by 1 Space.",
    "e|Sprint|2|Use your Minor Action to take the Move Action. Once used, you can't use it again until you take a turn without taking the Move Action.",
    "e|Charge|2|If you move at least 2 Spaces in a straight line before making a Melee Attack, the damage of the Attack increases by 1.",
    "e|Burrow Speed|2|You gain a Burrow Speed equal to half your Movement Speed.",
    "e|Jumper|1|Your Jump Distance increases by 2, and you can take the Jump Action as a Minor Action.",
    "e|Strong Jumper|1|You no longer need to move 2 Spaces before a Running Jump, and you take 0 damage from Controlled Falling of 5 Spaces or less.",
    "e|Glide Speed|2|While not Incapacitated, glide horizontally, with Controlled Falling and Altitude Drop benefits.",
    "e|Limited Flight|2|Requires Glide Speed. While not Incapacitated, you can spend 2 Spaces of movement to ascend 1 Space vertically, and you maintain your altitude at the end of your turn in the air.",
    "e|Full Flight|2|Requires Limited Flight. You have a Fly Speed equal to your Ground Speed.",
    "e|Flyby|1|Requires Limited Flight. You don't provoke Opportunity Attacks when you Fly out of an enemy's reach.",
    "e|Stealth Feathers|2|Requires Limited Flight. You have ADV on Stealth Checks while Flying.",
    "e|Winged Arms|-1|Requires any Flying Beast Trait. Your arms are also your wings, so you can't hold anything in your hands while gliding or flying.",
    "e|Tough|1|Your HP maximum increases by 1.",
    "e|Thick-Skinned|1|While not wearing Armor, gain +1 AD.",
    "e|Powerful Build|2|You increase by 1 Size, but you occupy the Space of a creature 1 Size smaller.",
    "e|Long-Limbed|3|When you make a Melee Martial Attack, your reach is 1 Space greater than normal.",
    "e|Additional Limb|1|You have an additional limb with a reach of 1 Space that can lift, hold, drop, push, pull, or grapple. It can't wield Weapons, Shields, or Spell Focuses, and can't perform Somatic Components. You can take this Trait multiple times.",
    "e|Capable Limb|2|Requires Additional Limb. Your limb can wield Weapons, Shields, or Spell Focuses, and perform Somatic Components. You can take this Trait once per Additional Limb.",
    "e|Natural Armor|2|Requires Thick-Skinned. While not wearing Armor, you gain PDR.",
    "e|Hard Shell|1|Requires Thick-Skinned. While not wearing Armor, your AD increases by 1, your Movement Speed decreases by 1, and you're immune to being Flanked.",
    "e|Shell Retreat|1|Requires Hard Shell. Spend 1 AP to retreat into or come out of your shell. While in it, you gain +5 PD and AD, PDR, EDR, and ADV on Might Saves, but you're Prone, can't move, have DisADV on Agility Saves, and can't take Reactions.",
    "e|Camouflage|2|You can change the color and pattern of your body, and you have ADV on Stealth Checks while motionless.",
    "e|Prowler|1|You have ADV on Stealth Checks while in Darkness.",
    "e|Cold Resistance|2|You have Cold Resistance (Half) and Resistance to Exhaustion from cold temperatures.",
    "e|Fire Resistance|2|You have Fire Resistance (Half) and Resistance to Exhaustion from hot temperatures.",
    "e|Short-Legged|-1|Your Speed decreases by 1 Space.",
    "e|Small-Sized|-1|Your Size is considered Small.",
    "e|Reckless|-1|Your PD decreases by 1.",
    "e|Natural Weapon|1|You have up to 2 Natural Weapons, such as claws, horns, fangs, or a tail. They make Unarmed Strikes that deal 1 Bludgeoning, Piercing, or Slashing damage, and you can perform Martial Enhancements with them.",
    "e|Extended Natural Weapon|2|Requires Natural Weapon. Your Natural Weapon now has the Reach Property.",
    "e|Natural Projectile|1|Requires Natural Weapon. You can make a Ranged Martial Attack with your Natural Weapon with a Range of 10 Spaces.",
    "e|Natural Weapon Passive|1|Requires Natural Weapon. Choose a Weapon Style that fits your Natural Weapon, and benefit from its passive.",
    "e|Rend|1|Requires Natural Weapon. Spend 1 AP when you make an Attack Check with your Natural Weapon to force a Physical Save. Failure: The target begins Bleeding.",
    "e|Retractable Natural Weapon|1|Requires Natural Weapon. Your Natural Weapon can be concealed or retracted and gains the Concealable Property.",
    "e|Venomous Natural Weapon|1|Requires Natural Weapon. When you Hit with your Natural Weapon, the target makes a Physical Save. Failure: The target becomes Impaired until the start of your next turn.",
    "e|Fast Reflexes|2|You gain ADV on Initiative Checks and on the first Attack Check you make in Combat.",
    "e|Mimicry|1|You can mimic simple sounds you've heard and repeat short 3 word phrases that sound identical. A creature can make an Insight Check contested by your Trickery Check to tell if the sound is real.",
    "e|Intimidating Shout|2|Once per Combat, spend 1 AP to let out a shout. Creatures within 5 Spaces that can hear you make a Charisma Save contested by your Attack Check. Failure: The target is Hindered on its next Attack Check or Spell Attack.",
    "e|Toxic Fortitude|2|You have Poison Resistance (Half) and ADV on Saves against being Poisoned.",
    "e|Shoot Webs|2|Spend 1 AP to shoot webs at a target within 5 Spaces. Make an Attack Check contested by its Physical Save. Success: The target is Restrained by webbing, and can spend 1 AP on its turn to try to escape. The webbing can be destroyed (PD 5, AD 10, 2 HP; immune to Bludgeoning, Poison, and Psychic damage)."
  ] }
];

const skillList = ["Acrobatics", "Animal", "Athletics", "Awareness", "Influence", "Insight", "Intimidation", "Investigation", "Medicine", "Stealth", "Survival", "Trickery"];
const tradeList = ["Arcana", "History", "Nature", "Occultism", "Religion"];
const backgroundPresets = [
  { id: "soldier", name: "Soldier", summary: "Trained in drills and discipline, used to keeping a line together. Suggested picks; change any of them.", skills: ["Athletics", "Intimidation", "Awareness", "Medicine", "Survival"], trades: ["Nature"] },
  { id: "scholar", name: "Scholar", summary: "Well read, and used to digging through old records for answers. Suggested picks; change any of them.", skills: ["Investigation", "Insight", "Medicine", "Influence", "Awareness"], trades: ["History", "Arcana", "Religion"] },
  { id: "outlander", name: "Outlander", summary: "Raised far from towns and learned to survive on their own. Suggested picks; change any of them.", skills: ["Survival", "Athletics", "Animal", "Awareness", "Stealth"], trades: ["Nature", "History"] },
  { id: "criminal", name: "Criminal", summary: "Knows the back alleys and the people who work them. Suggested picks; change any of them.", skills: ["Stealth", "Trickery", "Acrobatics", "Influence", "Insight"], trades: ["Occultism", "History"] },
  { id: "acolyte", name: "Acolyte", summary: "Raised in a temple or shrine, serving a faith and the people it cares for. Suggested picks; change any of them.", skills: ["Insight", "Influence", "Medicine", "Awareness", "Animal"], trades: ["Religion", "History", "Occultism"] }
];

const trades = [
  { id: "smith", name: "Smith", summary: "Sample summary. Works metal and knows how to repair armor and tools." },
  { id: "herbalist", name: "Herbalist", summary: "Sample summary. Gathers plants and makes remedies for the road." },
  { id: "tinker", name: "Tinker", summary: "Sample summary. Fixes gadgets and makes useful odds and ends." },
  { id: "cartographer", name: "Cartographer", summary: "Sample summary. Maps unfamiliar land and reads the stars." }
];
const gearItems = [
  { id: "rope", name: "Rope (50 ft)" }, { id: "lantern", name: "Lantern" }, { id: "rations", name: "Trail rations" },
  { id: "healers-kit", name: "Healer's kit" }, { id: "tinderbox", name: "Tinderbox" }, { id: "waterskin", name: "Waterskin" }
];

const character = {
  playerName: "", name: "", classId: null, ancestryId: null, backgroundId: null,
  tradeId: null, gear: [], maneuvers: [], level: 1, ancestryIds: [], traits: [], bgSkills: [], bgTrades: [], skillConv: 0, tradeConv: 0, intelligence: 0, bgTrait: "", customBackgrounds: [], customTrades: [], appearance: "", backstory: "", skillLevels: {}, skillBoost: {}, tradeLevels: {}, tradeBoost: {}, attrMethod: null, pool: [], attrIdx: {}, attrExtra: {}, attrInsure: {}, pointBuy: { might: -2, agility: -2, charisma: -2, intelligence: -2 }, traitChoice: {}, languages: {}, startPicks: { arsenal: [], armor: null, tools: [] }
};
const expanded = { ancestryId: null, backgroundId: null, tradeId: null };
const openSections = { maneuvers: true };
const BLANK = JSON.parse(JSON.stringify(character));
let current = 0;

const trackEl = document.getElementById("track");
const pageEl = document.getElementById("page");
const backBtn = document.getElementById("back");
const nextBtn = document.getElementById("next");
const overlayEl = document.getElementById("overlay");
const notesEl = document.getElementById("notes");
document.getElementById("libBtn").addEventListener("click", openLibrary);
document.getElementById("newBtn").addEventListener("click", openChoice);
const creatorEl = document.getElementById("creator");
const charSheetEl = document.getElementById("charSheet");
const footerEl = document.getElementById("footerBar");
const lastIndex = steps.length - 1;

function maneuverCap() {
  const lv = character.level;
  return 2 + Number(lv >= 3) + Number(lv >= 5) + Number(lv >= 7) + Number(lv >= 9) + Number(lv >= 10);
}

function trimManeuvers() {
  const cap = maneuverCap();
  if (character.maneuvers.length > cap) character.maneuvers = character.maneuvers.slice(0, cap);
}

function subhead(text) {
  const h = document.createElement("h3");
  h.className = "subhead";
  h.textContent = text;
  return h;
}

function makeField(id, labelText, placeholder, value, onInput, gap) {
  const label = document.createElement("label");
  label.htmlFor = id;
  label.textContent = labelText;
  if (gap) label.className = "field-gap";
  const input = document.createElement("input");
  input.type = "text";
  input.id = id;
  input.maxLength = 40;
  input.placeholder = placeholder;
  input.autocomplete = "off";
  input.value = value;
  input.addEventListener("input", () => {
    onInput(input.value.trim());
    updateButtons();
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && canContinue()) go(1);
  });
  return [label, input];
}

function renderTrack() {
  trackEl.innerHTML = "";
  steps.forEach((step, i) => {
    const li = document.createElement("li");
    li.textContent = step.label;
    if (i === current) li.className = "current";
    else if (i < current) li.className = "done";
    li.setAttribute("aria-current", i === current ? "step" : "false");
    trackEl.appendChild(li);
  });
}

function renderCardPicker(field, heading, items) {
  const list = document.createElement("div");
  list.className = "card-list";
  items.forEach((item) => {
    const isOpen = expanded[field] === item.id;
    const isChosen = character[field] === item.id;
    const card = document.createElement("div");
    card.className = "option-card" + (isChosen ? " chosen" : "");
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "option-toggle";
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.textContent = item.name + (isChosen ? " (selected)" : "");
    toggle.addEventListener("click", () => {
      expanded[field] = isOpen ? null : item.id;
      renderPage();
    });
    card.appendChild(toggle);
    if (isOpen) {
      const detail = document.createElement("div");
      detail.className = "option-detail";
      const summary = document.createElement("p");
      summary.textContent = item.summary;
      const pick = document.createElement("button");
      pick.type = "button";
      pick.textContent = isChosen ? "Selected" : "Select " + item.name;
      pick.disabled = isChosen;
      pick.addEventListener("click", () => {
        character[field] = item.id;
        renderPage();
        updateButtons();
      });
      detail.append(summary, pick);
      card.appendChild(detail);
    }
    list.appendChild(card);
  });
  pageEl.append(subhead(heading), list);
}

function sheetSections() {
  const cls = classes.find((c) => c.id === character.classId);
  const cm = Math.ceil(character.level / 2);
  const ancNames = character.ancestryIds.map((id) => ancestries.find((a) => a.id === id).name);
  const bg = backgroundPresets.find((b) => b.id === character.backgroundId)
    || character.customBackgrounds.find((b) => b.id === character.backgroundId);
  const traitNames = selectedTraitList().map((t) => t.name + " (" + ancestries.find((a) => a.id === t.ancId).name + ")");
  const features = cls ? classFeatures[cls.id].filter((f) => f.lv <= character.level).map((f) => "Level " + f.lv + ": " + f.name) : [];
  const skillLines = character.bgSkills.map((n) => {
    const lv = levelOf("bgSkills", n);
    return n + " (" + (skillAttr[n] || "") + "): " + LEVEL_NAMES[lv] + ", +" + 2 * lv;
  });
  const tradeLines = character.bgTrades.map((n) => {
    const lv = levelOf("bgTrades", n);
    return n + " (" + (tradeAttr[n] || "") + "): " + LEVEL_NAMES[lv] + ", +" + 2 * lv;
  });
  const maneuverNames = character.maneuvers.map((id) => (maneuvers.find((m) => m.id === id) || { name: id }).name);
  const gearNames = allGearNames();
  const none = (arr) => (arr.length ? arr : ["None chosen"]);
  return [
    { title: "Player and character", lines: [
      "Player: " + (character.playerName || "-"),
      "Character: " + (character.name || "-"),
      "Class: " + (cls ? cls.name : "-") + ", level " + character.level,
      "Ancestry: " + (ancNames.join(" and ") || "-"),
      "Background: " + (bg ? bg.name : "-")
    ] },
    { title: "Attributes", lines: ATTR.map((a) => ATTR_LABEL[a] + ": " + (attrVal(a) >= 0 ? "+" : "") + attrVal(a)).concat(["Prime Modifier: " + primeVal()]) },
    { title: "Movement", lines: movementLines() },
    { title: "Combat", lines: [
      "Combat Mastery: " + cm,
      "PD: " + (8 + cm + attrVal("agility") + attrVal("intelligence")) + " before bonuses",
      "AD: " + (8 + cm + attrVal("might") + attrVal("charisma")) + " before bonuses",
      "Grit Points: " + Math.max(0, 2 + attrVal("charisma"))
    ] },
    { title: "Class features", lines: none(features) },
    { title: "Ancestry traits", lines: none(traitNames) },
    { title: "Skills", lines: none(skillLines) },
    { title: "Trades", lines: none(tradeLines) },
    { title: "Languages", lines: ["Common (fluent)"].concat(Object.entries(character.languages).map(([n, v]) => n + " (" + v + ")")).concat(["Language points: " + languageTotal()]) },
    { title: "Maneuvers", lines: none(maneuverNames) },
    { title: "Gear", lines: none(gearNames) },
    { title: "Attacks", lines: attackRows().map((r) => r[0] + ": " + r[1] + " " + r[2] + " (" + r[3] + ")") },
    { title: "Background trait", lines: [character.bgTrait || "None written"] },
    { title: "Appearance", lines: [character.appearance || "Not written yet"] },
    { title: "Backstory", lines: [character.backstory || "Not written yet"] }
  ];
}

function buildPdf() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: "pt", format: "letter" });
  const margin = 48;
  const width = 612 - margin * 2;
  let y = margin;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("DC-20 Character Sheet", margin, y);
  y += 28;
  sheetSections().forEach((sec) => {
    if (y > 700) {
      doc.addPage();
      y = margin;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(sec.title, margin, y);
    y += 16;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    sec.lines.forEach((line) => {
      doc.splitTextToSize(line, width).forEach((part) => {
        if (y > 740) {
          doc.addPage();
          y = margin;
        }
        doc.text(part, margin, y);
        y += 13;
      });
    });
    y += 8;
  });
  return doc.output("blob");
}

async function downloadSheet(statusEl) {
  if (!window.jspdf) {
    statusEl.textContent = "The PDF builder didn't load. Refresh the page and try again.";
    return;
  }
  const blob = buildPdf();
  const base = (character.name || "character").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "character";
  const filename = base + "-sheet.pdf";
  let dl = null;
  try {
    dl = window.claude ? await window.claude.use("downloads") : null;
  } catch (e) {
    dl = null;
  }
  if (!dl) {
    statusEl.textContent = "Saving isn't available in this view. Open the page in claude.ai to download the PDF.";
    return;
  }
  try {
    await dl.save({ filename, data: blob });
    statusEl.textContent = "Saved " + filename + ".";
  } catch (err) {
    const code = err && err.code;
    statusEl.textContent = code === "declined" ? "Download cancelled."
      : code === "rate_limited" ? "Please wait a moment, then try again."
      : "The PDF couldn't be saved here.";
  }
}

let previewUrl = null;

function renderReview() {
  pageEl.appendChild(subhead("Preview of your filled sheet"));
  const missing = missingNotes();
  if (missing.length) {
    pageEl.appendChild(introLine("Still to fill in: " + missing.join(", ") + ". You can download now and finish these later."));
  }

  const wrap = document.createElement("div");
  wrap.className = "review-preview";
  const note = introLine("Building the preview...");
  wrap.appendChild(note);
  pageEl.appendChild(wrap);

  const status = introLine("");
  const actions = document.createElement("div");
  actions.className = "tabs";
  const filled = document.createElement("button");
  filled.type = "button";
  filled.textContent = "Download fillable sheet";
  filled.addEventListener("click", () => downloadFilled(status, false));
  const summary = document.createElement("button");
  summary.type = "button";
  summary.className = "secondary";
  summary.textContent = "Download summary PDF";
  summary.addEventListener("click", () => downloadSheet(status));
  const printable = document.createElement("button");
  printable.type = "button";
  printable.className = "secondary";
  printable.textContent = "Download printable sheet";
  printable.addEventListener("click", () => downloadFilled(status, true));
  actions.append(filled, printable, summary);
  pageEl.append(actions, status);

  const details = document.createElement("details");
  details.className = "acc";
  const head = document.createElement("summary");
  head.textContent = "Text summary";
  const body = document.createElement("div");
  body.className = "acc-body";
  sheetSections().forEach((sec) => {
    const h = document.createElement("h4");
    h.className = "group-head";
    h.textContent = sec.title;
    body.appendChild(h);
    sec.lines.forEach((line) => {
      const p = document.createElement("p");
      p.className = "review-line";
      p.textContent = line;
      body.appendChild(p);
    });
  });
  details.append(head, body);
  pageEl.appendChild(details);

  refreshPreview(wrap, note);
}

async function refreshPreview(wrap, note) {
  if (!window.pdfjsLib || !window.PDFLib) {
    note.textContent = "The preview couldn't load. Refresh the page and try again.";
    return;
  }
  try {
    const bytes = await fillSheetBytes(true);
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    const pdf = await window.pdfjsLib.getDocument({ data: bytes }).promise;
    wrap.innerHTML = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      canvas.style.width = "100%";
      canvas.style.display = "block";
      canvas.style.marginBottom = "1rem";
      await page.render({
        canvasContext: canvas.getContext("2d"),
        viewport,
        annotationMode: window.pdfjsLib.AnnotationMode.ENABLE_FORMS
      }).promise;
      wrap.appendChild(canvas);
    }
  } catch (e) {
    note.textContent = "The preview couldn't be built. You can still use the download buttons below.";
  }
}

async function fillSheetBytes(flatten = false) {
  const { PDFDocument } = window.PDFLib;
  const bytes = await loadTemplate();
  const doc = await PDFDocument.load(bytes);
  const form = doc.getForm();
  const set = (name, value) => {
    try { form.getTextField(name).setText(value === null || value === undefined ? "" : String(value)); } catch (e) { /* field not on this sheet */ }
  };
  const tick = (name, on) => {
    try { const box = form.getCheckBox(name); if (on) box.check(); else box.uncheck(); } catch (e) { /* field not on this sheet */ }
  };
  const fmt = (v) => (v === 0 ? "0" : (v > 0 ? "+" : "") + v);
  const boxName = (key, n) => (key === "Influence" && n === 10 ? "Master-Influence-10" : "Mastery-" + key + "-" + n);
  const markMastery = (key, level) => {
    for (let k = 1; k <= 5; k++) tick(boxName(key, 2 * k), k <= level);
  };
  const KNOWLEDGE = ["Arcana", "History", "Nature", "Occultism", "Religion"];
  const attr = (k) => attrVal(k);
  const cls = classes.find((c) => c.id === character.classId);
  const cm = Math.ceil(character.level / 2);
  const prime = primeVal();
  const ancestryNames = character.ancestryIds.map((id) => ancestries.find((a) => a.id === id).name);
  const bg = backgroundPresets.find((b) => b.id === character.backgroundId)
    || character.customBackgrounds.find((b) => b.id === character.backgroundId);
  const moveLines = movementLines();
  const moveSpeed = ((moveLines[0].match(/Move Speed: (\d+)/) || [])[1]) || "";
  const jumpLine = moveLines.find((l) => l.startsWith("Jump Distance")) || "";
  const jump = (jumpLine.match(/(\d+) Spaces/) || [])[1] || "";

  set("Player Name", character.playerName);
  set("Character Name", character.name);
  set("Class & Subclass", cls ? cls.name : "");
  set("Ancestry", ancestryNames.join(" & "));
  set("Level", character.level);
  set("Combat Mastery", cm);
  set("Prime", prime);
  set("Might", attr("might"));
  set("Agility", attr("agility"));
  set("Charisma", attr("charisma"));
  set("Intelligence", attr("intelligence"));
  set("Might Save", fmt(attr("might") + cm));
  set("Agility Save", fmt(attr("agility") + cm));
  set("Charisma Save", fmt(attr("charisma") + cm));
  set("Intelligence Save", fmt(attr("intelligence") + cm));
  set("Attack Check", fmt(cm + prime));
  set("Save DC", 10 + cm + prime);
  set("Initiative", fmt(cm + attr("agility")));
  set("Physical Defense", 8 + cm + attr("agility") + attr("intelligence"));
  set("Mental Defense", 8 + cm + attr("might") + attr("charisma"));

  ATTR_SKILL_FIELDS.forEach((name) => {
    const lv = levelOf("bgSkills", name);
    const key = (skillAttr[name] || "Prime").toLowerCase();
    const av = key === "prime" ? prime : attr(key);
    set(name, fmt(2 * lv + av));
    markMastery(name, lv);
  });

  KNOWLEDGE.forEach((name) => {
    const lv = levelOf("bgTrades", name);
    set(name, fmt(2 * lv + attr("intelligence")));
    markMastery(name, lv);
  });

  const extraTrades = character.bgTrades.filter((n) => !KNOWLEDGE.includes(n));
  ["A", "B", "C", "D"].forEach((r, i) => {
    const name = extraTrades[i];
    if (!name) return;
    const lv = levelOf("bgTrades", name);
    const key = (tradeAttr[name] || "Intelligence").toLowerCase();
    set("Custom Trade " + r, name);
    set("Trade " + r, fmt(2 * lv + attr(key)));
    markMastery("Trade-" + r, lv);
  });

  set("Language A", "Common");
  tick("Mastery-Language-A-Fluent", true);
  const learned = Object.entries(character.languages);
  ["B", "C", "D"].forEach((L, i) => {
    const e = learned[i];
    set("Language " + L, e ? e[0] : "");
    tick("Mastery-Language-" + L + "-Limited", !!e && e[1] === "limited");
    tick("Mastery-Language-" + L + "-Fluent", !!e && e[1] === "fluent");
  });

  const hpMod = selectedTraitList().reduce((n, t) => n + (t.name === "Tough" ? 1 : t.name === "Frail" ? -2 : 0), 0);
  const maxHp = 8 + attr("might") + hpMod;
  set("Hit Points Max", maxHp);
  set("Hit Points Current", maxHp);
  set("Rest Point Cap", maxHp);
  set("Rest Point Current", maxHp);
  set("Stamina Points Max", 2);
  set("Stamina Points Current", 2);
  const grit = Math.max(0, 2 + attr("charisma"));
  set("Grit Point Cap", grit);
  set("Grit Point Current", grit);
  set("Death Threshold", -(prime + cm));
  set("Move Speed", moveSpeed);
  set("Jump Distance", jump);

  const short = (text) => {
    const t = String(text || "").replace(/\s+/g, " ");
    return t.length > 70 ? t.slice(0, 67).replace(/\s+\S*$/, "") + "..." : t;
  };
  const classEntries = cls
    ? classFeatures[cls.id].filter((f) => f.lv <= character.level).map((f) => f.name + " (" + short(f.text) + ")")
    : [];
  const traitEntries = selectedTraitList().map((t) => t.name + " (" + short(t.text) + ")");
  const maneuverEntries = character.maneuvers.map((id) => {
    const m = maneuvers.find((x) => x.id === id);
    return m ? m.name + " (" + short(m.summary) + ")" : id;
  });
  set("Features", classEntries.concat(traitEntries, maneuverEntries).join("; "));
  set("Carried", allGearNames().join("; "));
  attackRows().slice(0, 4).forEach((r, i) => {
    const L = ["A", "B", "C", "D"][i];
    set("Attack " + L, r[0]);
    set("Attack " + L + " Dmg", r[1]);
    set("Attack " + L + " Type", r[2]);
    set("Attack " + L + " Notes", r[3]);
  });
  set("Misc", "Background: " + (bg ? bg.name : "") + ". Trait: " + (character.bgTrait || "") + ". Appearance: " + (character.appearance || "") + ". Backstory: " + (character.backstory || ""));

  try {
    form.acroForm.dict.set(window.PDFLib.PDFName.of("NeedAppearances"), window.PDFLib.PDFBool.True);
  } catch (e) { /* viewers still show the values */ }
  if (flatten) form.flatten();
  return await doc.save();
}

async function downloadFilled(statusEl, flatten = false) {
  if (!window.PDFLib) {
    statusEl.textContent = "The form filler didn't load. Refresh the page and try again.";
    return;
  }
  statusEl.textContent = "Filling the sheet...";
  let bytes;
  try {
    bytes = await fillSheetBytes(flatten);
  } catch (e) {
    statusEl.textContent = "The sheet couldn't be filled.";
    return;
  }
  const base = (character.name || "character").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "character";
  const filename = base + (flatten ? "-printable" : "") + "-DC20-sheet.pdf";
  let dl = null;
  try {
    dl = window.claude ? await window.claude.use("downloads") : null;
  } catch (e) {
    dl = null;
  }
  if (!dl) {
    statusEl.textContent = "Saving isn't available in this view. Open the page in claude.ai to download the sheet.";
    return;
  }
  try {
    await dl.save({ filename, data: bytes });
    statusEl.textContent = "Saved " + filename + ".";
  } catch (err) {
    const code = err && err.code;
    statusEl.textContent = code === "declined" ? "Download cancelled."
      : code === "rate_limited" ? "Please wait a moment, then try again."
      : "The sheet couldn't be saved here.";
  }
}

const ATTR_SKILL_FIELDS = ["Awareness", "Athletics", "Intimidation", "Acrobatics", "Trickery", "Stealth", "Animal", "Influence", "Insight", "Investigation", "Medicine", "Survival"];

const LANGUAGE_LIST = ["Dwarvish", "Elvish", "Gnomish", "Halfling", "Human", "Orcish", "Common Sign", "Giant", "Draconic", "Fey", "Elemental", "Celestial", "Fiendish", "Deep Speech"];

function languagesUsed() {
  return Object.values(character.languages).reduce((n, v) => n + (v === "fluent" ? 2 : 1), 0);
}

function setLanguage(name, action) {
  const cur = character.languages[name];
  const free = languagesUsed() < languageTotal();
  if (action === "learn" && !cur && free) character.languages[name] = "limited";
  if (action === "fluent" && cur === "limited" && free) character.languages[name] = "fluent";
  if (action === "remove" && cur) delete character.languages[name];
  renderPage();
  updateButtons();
}

function renderLanguages() {
  pageEl.appendChild(subhead("Languages"));
  pageEl.appendChild(introLine("Common is fluent. Language points used: " + languagesUsed() + " of " + languageTotal() + ". Limited costs 1 point, and upgrading to Fluent costs 1 more. There's no limit on how many languages you can learn."));
  const list = document.createElement("div");
  list.className = "gear-list";
  LANGUAGE_LIST.forEach((name) => {
    const cur = character.languages[name];
    const free = languagesUsed() < languageTotal();
    const row = document.createElement("div");
    row.className = "gear-item";
    const label = document.createElement("strong");
    label.textContent = name;
    label.style.flex = "1";
    const status = document.createElement("span");
    status.textContent = cur ? cur.charAt(0).toUpperCase() + cur.slice(1) : "Not learned";
    row.append(label, status);
    if (!cur) row.appendChild(miniButton("Learn (1 point)", () => setLanguage(name, "learn")));
    if (cur === "limited") row.appendChild(miniButton("Make fluent (1 point)", () => setLanguage(name, "fluent")));
    if (cur) row.appendChild(miniButton("Remove (refund)", () => setLanguage(name, "remove")));
    row.querySelectorAll("button").forEach((b) => { if (b.textContent.includes("point") && !free) b.disabled = true; });
    list.appendChild(row);
  });
  pageEl.appendChild(list);
}

const WEAPON_NAMES = ["Sickle", "Hand Axe", "Throwing Star", "Brass Knuckles", "Club", "Light Hammer", "Boomerang", "Mining Pick", "Dart", "Javelin", "Throwing Dagger", "Short Sword", "Rapier", "Chain Whip", "Battleaxe", "Flail", "Morningstar", "Warhammer", "Pickaxe", "Spear", "Long Spear", "Bo Staff", "Longsword", "Bastard Sword", "Bull Whip", "Scythe", "Greataxe", "Halberd", "War Flail", "Meteor Hammer", "Greatmaul", "Pike", "Quarterstaff", "Glaive", "Greatsword", "Great Whip", "Sling", "Hand Crossbow", "Hand Stonebow", "Shortbow", "Longbow", "Greatbow", "Blowgun", "Light Crossbow", "Heavy Crossbow", "Stonebow", "Slingshot", "War Sling"];
const LIGHT_SHIELDS = ["Buckler", "Round Shield", "Heater Shield"];
const HEAVY_SHIELDS = ["Kite Shield", "Tower Shield"];
const CLASS_START = {
  barbarian: { kind: "shield", arsenal: 3, armor: "any", tools: { count: 1, options: ["Brewer's Supplies", "Cooking Utensils", "Leatherworker's Tools", "Sculptor's Tools"] } },
  champion: { kind: "shield", arsenal: 3, armor: "any", tools: { count: 1, options: ["Carpenter's Tools", "Cartographer's Tools", "Gaming Kit", "Mason's Tools"] } },
  commander: { kind: "shield", arsenal: 3, armor: "any", tools: { count: 1, options: ["Cartographer's Tools", "Calligrapher's Supplies", "Cryptographer's Tools", "Gaming Set"] } },
  hunter: { kind: "light", arsenal: 3, armor: "light", tools: { count: 1, options: ["Disguise Kit", "Herbalist's Supplies", "Leatherworker's Tools", "Sculptor's Tools"] } },
  monk: { kind: "weapon", arsenal: 2, armor: "light", tools: { count: 2, options: ["Brewer's Supplies", "Calligrapher's Supplies", "Cooking Utensils", "Weaver's Tools"] } },
  rogue: { kind: "light", arsenal: 3, armor: "light", tools: { count: 1, options: ["Cryptographer's Tools", "Disguise Kit", "Herbalist's Supplies", "Lockpicking Tools"] } }
};

function arsenalOptions(kind) {
  if (kind === "weapon") return WEAPON_NAMES;
  if (kind === "light") return WEAPON_NAMES.concat(LIGHT_SHIELDS);
  return WEAPON_NAMES.concat(LIGHT_SHIELDS, HEAVY_SHIELDS);
}

function allGearNames() {
  const picked = character.gear.map((id) => (gearItems.find((g) => g.id === id) || { name: id }).name);
  const start = [...character.startPicks.arsenal, character.startPicks.armor, ...character.startPicks.tools].filter(Boolean);
  return picked.concat(start);
}

function selectRow(labelText, options, value, onChange) {
  const row = document.createElement("div");
  row.className = "gear-item";
  const label = document.createElement("strong");
  label.textContent = labelText;
  label.style.flex = "1";
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", labelText);
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "Choose";
  sel.appendChild(none);
  options.forEach((o) => {
    const opt = document.createElement("option");
    opt.value = o;
    opt.textContent = o;
    opt.selected = value === o;
    sel.appendChild(opt);
  });
  sel.addEventListener("change", () => onChange(sel.value));
  row.append(label, sel);
  return row;
}

function fillStartingPicks() {
  const pkg = CLASS_START[character.classId];
  if (!pkg) return;
  character.startPicks = {
    arsenal: CLASS_ARSENAL[character.classId].slice(0, pkg.arsenal),
    armor: "Light Armor",
    tools: pkg.tools.options.slice(0, pkg.tools.count)
  };
  renderPage();
  updateButtons();
}

function renderStartingEquipment() {
  pageEl.appendChild(subhead("Starting equipment"));
  const pkg = CLASS_START[character.classId];
  if (!pkg) {
    pageEl.appendChild(introLine("Pick a class on the Name & class page to see the starting equipment it gives you."));
    pageEl.appendChild(introLine("Your background's starting equipment is coming soon, so nothing is added from it yet."));
    return;
  }
  const clsName = classes.find((c) => c.id === character.classId).name;
  pageEl.appendChild(introLine(clsName + " starts with an arsenal of " + pkg.arsenal + " weapons or shields, " + (pkg.armor === "any" ? "1 set of light or heavy armor" : "1 set of light armor") + ", and " + pkg.tools.count + " trade tool" + (pkg.tools.count > 1 ? "s" : "") + ". Background starting equipment is coming soon."));
  const fill = document.createElement("button");
  fill.type = "button";
  fill.textContent = "Fill in starting equipment for me";
  fill.addEventListener("click", fillStartingPicks);
  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "secondary";
  clear.textContent = "Clear starting picks";
  clear.addEventListener("click", () => {
    character.startPicks = { arsenal: [], armor: null, tools: [] };
    renderPage();
    updateButtons();
  });
  const tabs = document.createElement("div");
  tabs.className = "tabs";
  tabs.append(fill, clear);
  pageEl.appendChild(tabs);

  const opts = arsenalOptions(pkg.kind);
  for (let i = 0; i < pkg.arsenal; i++) {
    pageEl.appendChild(selectRow("Arsenal " + (i + 1), opts, character.startPicks.arsenal[i], (v) => {
      const next = character.startPicks.arsenal.slice();
      next[i] = v || undefined;
      character.startPicks.arsenal = next.filter(Boolean);
      renderPage();
      updateButtons();
    }));
  }

  if (pkg.armor === "any") {
    pageEl.appendChild(selectRow("Armor", ["Light Armor", "Heavy Armor"], character.startPicks.armor, (v) => {
      character.startPicks.armor = v || null;
      renderPage();
      updateButtons();
    }));
  } else {
    pageEl.appendChild(introLine("Armor: Light Armor (included)."));
  }

  pageEl.appendChild(subhead("Trade tools (choose " + pkg.tools.count + ")"));
  const toolList = document.createElement("div");
  toolList.className = "gear-list";
  pkg.tools.options.forEach((t) => {
    const picked = character.startPicks.tools.includes(t);
    const full = !picked && character.startPicks.tools.length >= pkg.tools.count;
    const row = document.createElement("label");
    row.className = "gear-item";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = picked;
    box.disabled = full;
    box.addEventListener("change", () => {
      character.startPicks.tools = box.checked
        ? [...character.startPicks.tools, t]
        : character.startPicks.tools.filter((x) => x !== t);
      renderPage();
      updateButtons();
    });
    const text = document.createElement("span");
    text.textContent = t;
    row.append(box, text);
    toolList.appendChild(row);
  });
  pageEl.appendChild(toolList);
}

const WEAPON_STATS = {
  "Sickle": "1|Slashing|Melee 5/10. Concealable, Toss",
  "Hand Axe": "1|Slashing|Melee 5/10. Toss",
  "Throwing Star": "1|Slashing|Melee 5/10. Toss",
  "Brass Knuckles": "1|Bludgeoning|Melee 1. Concealable, Impact",
  "Club": "1|Bludgeoning|Melee 5/10. Concealable, Toss",
  "Light Hammer": "1|Bludgeoning|Melee 5/10. Impact, Toss",
  "Boomerang": "1|Bludgeoning|Melee 5/10. Toss, Returning",
  "Mining Pick": "1|Piercing|Melee 5/10. Impact, Toss",
  "Dart": "1|Piercing|Melee 5/10. Concealable, Toss",
  "Javelin": "1|Piercing|Melee 10/20. Thrown",
  "Throwing Dagger": "1|Slashing|Melee 5/10. Concealable, Toss",
  "Short Sword": "1|Slashing|Melee 1. Guard, Impact",
  "Rapier": "1|Slashing or Piercing|Melee 1. Guard, Multi-Faceted",
  "Chain Whip": "1|Slashing|Melee 2. Reach, Impact",
  "Battleaxe": "1|Slashing|Melee 1. Versatile, Impact",
  "Flail": "1|Bludgeoning or Slashing|Melee 1. Versatile, Multi-Faceted",
  "Morningstar": "1|Bludgeoning or Piercing|Melee 1. Versatile, Multi-Faceted",
  "Warhammer": "1|Bludgeoning or Piercing|Melee 1. Versatile, Multi-Faceted",
  "Pickaxe": "1|Piercing|Melee 1. Versatile, Impact",
  "Spear": "1|Piercing|Melee 5/10. Versatile, Toss",
  "Long Spear": "1|Piercing|Melee 2. Versatile, Reach",
  "Bo Staff": "1|Bludgeoning|Melee 1. Versatile, Guard",
  "Longsword": "1|Slashing|Melee 1. Versatile, Guard",
  "Bastard Sword": "1|Slashing|Melee 1. Versatile, Impact",
  "Bull Whip": "1|Slashing|Melee 2. Versatile, Reach, Unwieldy, Impact",
  "Scythe": "2|Slashing|Melee 2. Two-Handed, Heavy, Reach",
  "Greataxe": "2|Slashing|Melee 1. Two-Handed, Heavy, Impact",
  "Halberd": "1|Slashing or Piercing|Melee 2. Two-Handed, Multi-Faceted, Reach, Impact",
  "War Flail": "2|Bludgeoning or Slashing|Melee 1. Two-Handed, Heavy, Multi-Faceted",
  "Meteor Hammer": "2|Bludgeoning or Slashing|Melee 2. Two-Handed, Heavy, Multi-Faceted, Reach, Unwieldy",
  "Greatmaul": "2|Bludgeoning|Melee 1. Two-Handed, Heavy, Impact",
  "Pike": "2|Piercing|Melee 2. Two-Handed, Heavy, Reach, Impact, Unwieldy",
  "Quarterstaff": "1|Bludgeoning|Melee 2. Two-Handed, Guard, Reach, Impact",
  "Glaive": "2|Slashing|Melee 2. Two-Handed, Heavy, Reach",
  "Greatsword": "2|Slashing|Melee 1. Two-Handed, Heavy, Impact",
  "Great Whip": "2|Slashing|Melee 2. Two-Handed, Heavy, Reach, Impact, Unwieldy",
  "Sling": "1|Bludgeoning|Ranged 15/45. Ammo, Impact",
  "Hand Crossbow": "2|Piercing|Ranged 15/45. Ammo, Reload, Deft, Impact",
  "Hand Stonebow": "2|Bludgeoning or Piercing|Ranged 15/45. Ammo, Reload, Deft, Multi-Faceted",
  "Shortbow": "1|Piercing|Ranged 15/45. Two-Handed, Ammo, Impact, Silent",
  "Longbow": "1|Piercing|Ranged 30/90. Two-Handed, Ammo, Impact, Long-Ranged",
  "Greatbow": "2|Piercing|Ranged 15/45. Two-Handed, Ammo, Impact, Heavy, Cumbersome",
  "Blowgun": "1|Piercing|Ranged 15/45. Two-Handed, Ammo, Deft, Silent",
  "Light Crossbow": "3|Piercing|Ranged 15/45. Two-Handed, Ammo, Reload, Deft, Heavy",
  "Heavy Crossbow": "3|Piercing|Ranged 15/45. Two-Handed, Ammo, Reload, Deft, Impact, Heavy, Cumbersome",
  "Stonebow": "3|Bludgeoning or Piercing|Ranged 15/45. Two-Handed, Ammo, Reload, Deft, Multi-Faceted, Heavy, Cumbersome",
  "Slingshot": "1|Bludgeoning|Ranged 15/45. Two-Handed, Ammo, Impact, Silent",
  "War Sling": "2|Bludgeoning|Ranged 15/45. Two-Handed, Ammo, Heavy"
};

function attackRows() {
  const rows = [["Unarmed Strike", "0", "Bludgeoning", "Melee. Basic attack. Attack check is CM + Prime."]];
  character.startPicks.arsenal.forEach((name) => {
    if (WEAPON_STATS[name]) {
      const [dmg, type, notes] = WEAPON_STATS[name].split("|");
      rows.push([name, dmg, type, notes]);
    } else if (LIGHT_SHIELDS.includes(name) || HEAVY_SHIELDS.includes(name)) {
      rows.push([name + " (bash)", "1", "Bludgeoning", "Shield bash: Melee Martial Attack, 1 Bludgeoning on Hit."]);
    }
  });
  return rows;
}

let mode = "creator";
let rollOutEl = null;

function rollD20(label, bonus) {
  if (!rollOutEl) return;
  const d = Math.floor(Math.random() * 20) + 1;
  const note = d === 20 ? " Critical Success!" : d === 1 ? " Critical Failure!" : "";
  rollOutEl.textContent = label + ": d20 (" + d + ") " + (bonus >= 0 ? "+ " : "- ") + Math.abs(bonus) + " = " + (d + bonus) + note;
}

function statCard(title, value, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "stat-card";
  const big = document.createElement("b");
  big.textContent = value;
  const label = document.createElement("span");
  label.textContent = title;
  b.append(big, label);
  if (onClick) b.addEventListener("click", onClick);
  return b;
}

function sheetText(text) {
  const p = document.createElement("p");
  p.className = "review-line";
  p.textContent = text;
  return p;
}

function openSheet() {
  mode = "sheet";
  saveCharacter();
  openSections["s-attacks"] = true;
  creatorEl.hidden = true;
  footerEl.hidden = true;
  charSheetEl.hidden = false;
  renderSheet();
  window.scrollTo({ top: 0 });
}

function closeSheet() {
  mode = "creator";
  charSheetEl.hidden = true;
  creatorEl.hidden = false;
  footerEl.hidden = false;
  render();
  window.scrollTo({ top: 0 });
}

let sheetTab = "actions";

function bpPanel(title, children) {
  const box = document.createElement("section");
  box.className = "bp";
  const h = document.createElement("h3");
  h.className = "bp-title";
  h.textContent = title;
  box.append(h, ...children);
  return box;
}

function skillRow(name, bonus, trained, onClick, attrLabel) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "skill-row";
  const dot = document.createElement("span");
  dot.className = "dot" + (trained ? " on" : "");
  const attr = document.createElement("span");
  attr.className = "attr-tag";
  attr.textContent = attrLabel;
  const nm = document.createElement("span");
  nm.className = "skill-name";
  nm.textContent = name;
  const val = document.createElement("span");
  val.className = "skill-bonus";
  val.textContent = bonus;
  b.append(dot, attr, nm, val);
  b.addEventListener("click", onClick);
  return b;
}

function renderSheet() {
  charSheetEl.innerHTML = "";
  const sg = (v) => (v >= 0 ? "+" : "") + v;
  const cls = classes.find((c) => c.id === character.classId);
  const cm = Math.ceil(character.level / 2);
  const prime = primeVal();
  const ancNames = character.ancestryIds.map((id) => ancestries.find((a) => a.id === id).name).join(" & ");
  const bg = backgroundPresets.find((b) => b.id === character.backgroundId)
    || character.customBackgrounds.find((b) => b.id === character.backgroundId);
  const hpMod = selectedTraitList().reduce((n, t) => n + (t.name === "Tough" ? 1 : t.name === "Frail" ? -2 : 0), 0);
  const maxHp = 8 + attrVal("might") + hpMod;
  const grit = Math.max(0, 2 + attrVal("charisma"));
  const pd = 8 + cm + attrVal("agility") + attrVal("intelligence");
  const ad = 8 + cm + attrVal("might") + attrVal("charisma");
  const moveLines = movementLines();
  const moveSpeed = ((moveLines[0].match(/Move Speed: (\d+)/) || [])[1]) || "";
  const jump = ((moveLines.find((l) => l.startsWith("Jump Distance")) || "").match(/(\d+) Spaces/) || [])[1] || "";
  const skillBonus = (n) => {
    const lv = levelOf("bgSkills", n);
    const key = (skillAttr[n] || "Prime").toLowerCase();
    const av = key === "prime" ? prime : attrVal(key);
    return 2 * lv + av;
  };

  const header = document.createElement("header");
  header.className = "bp-header";
  const who = document.createElement("div");
  const h1 = document.createElement("h1");
  h1.textContent = character.name || "Your character";
  const sub = document.createElement("p");
  sub.className = "bp-sub";
  sub.textContent = (cls ? cls.name : "No class") + " " + character.level + " | " + (ancNames || "No ancestry") + " | " + (bg ? bg.name : "No background");
  who.append(h1, sub);
  const actions = document.createElement("div");
  actions.className = "bp-actions";
  actions.appendChild(miniButton("Back to creator", closeSheet));
  actions.appendChild(miniButton("Save to my characters", () => {
    const ok = saveCharacter();
    rollOutEl.textContent = ok ? "Saved to your characters." : "Couldn't save in this browser.";
  }));
  actions.appendChild(miniButton("My characters", openLibrary));
  header.append(who, actions);
  charSheetEl.appendChild(header);

  rollOutEl = document.createElement("p");
  rollOutEl.className = "bp-roll";
  rollOutEl.setAttribute("aria-live", "polite");
  charSheetEl.appendChild(rollOutEl);

  const grid = document.createElement("div");
  grid.className = "bp-grid";

  const left = document.createElement("div");
  left.className = "bp-col";
  left.appendChild(bpPanel("Attributes", ATTR.map((a) => {
    const row = statCard(ATTR_LABEL[a], sg(attrVal(a)), () => rollD20(ATTR_LABEL[a] + " check", attrVal(a)));
    return row;
  })));
  left.appendChild(bpPanel("Saving Throws", ATTR.map((a) => statCard(ATTR_LABEL[a] + " save", sg(attrVal(a) + cm), () => rollD20(ATTR_LABEL[a] + " save", attrVal(a) + cm)))));
  left.appendChild(bpPanel("Passive", [
    statCard("Awareness", 10 + skillBonus("Awareness")),
    statCard("Insight", 10 + skillBonus("Insight")),
    statCard("Investigation", 10 + skillBonus("Investigation"))
  ]));

  const mid = document.createElement("div");
  mid.className = "bp-col";
  const skillRows = [...skillList].sort().map((n) => {
    const bonus = skillBonus(n);
    return skillRow(n, sg(bonus), levelOf("bgSkills", n) > 0, () => rollD20(n + " check", bonus), (skillAttr[n] || "Prime").slice(0, 3).toUpperCase());
  });
  mid.appendChild(bpPanel("Skills", skillRows));

  const right = document.createElement("div");
  right.className = "bp-col bp-wide";
  const topRow = document.createElement("div");
  topRow.className = "bp-row";
  topRow.appendChild(bpPanel("Combat", [
    statCard("Attack Check", sg(cm + prime), () => rollD20("Attack check", cm + prime)),
    statCard("Save DC", 10 + cm + prime),
    statCard("Initiative", sg(cm + attrVal("agility")), () => rollD20("Initiative", cm + attrVal("agility"))),
    statCard("Combat Mastery", cm),
    statCard("PD", pd),
    statCard("AD", ad)
  ]));
  topRow.appendChild(bpPanel("Hit Points and Resources", [
    statCard("Hit Points", maxHp),
    statCard("Stamina", 2),
    statCard("Mana", 0),
    statCard("Rest Points", maxHp),
    statCard("Grit", grit),
    statCard("Death Threshold", -(prime + cm)),
    statCard("Move Speed", moveSpeed + " sp"),
    statCard("Jump Distance", jump + " sp")
  ]));
  right.appendChild(topRow);

  const tabs = [["actions", "Actions"], ["maneuvers", "Maneuvers"], ["features", "Features"], ["inventory", "Inventory"], ["background", "Background"]];
  const tabBar = document.createElement("div");
  tabBar.className = "bp-tabs";
  tabs.forEach(([key, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "bp-tab" + (sheetTab === key ? " on" : "");
    b.textContent = label;
    b.addEventListener("click", () => {
      sheetTab = key;
      renderSheet();
    });
    tabBar.appendChild(b);
  });
  const body = document.createElement("div");
  body.className = "bp-body";

  if (sheetTab === "actions") {
    const table = document.createElement("div");
    table.className = "bp-table";
    const head = document.createElement("div");
    head.className = "bp-row-head";
    head.innerHTML = "";
    ["Attack", "Attack Check", "Damage", "Notes"].forEach((t) => {
      const c = document.createElement("span");
      c.textContent = t;
      head.appendChild(c);
    });
    table.appendChild(head);
    attackRows().forEach((r) => {
      const line = document.createElement("div");
      line.className = "bp-row-line";
      const name = document.createElement("span");
      name.textContent = r[0];
      const hit = miniButton(sg(cm + prime), () => rollD20(r[0] + " attack", cm + prime));
      const dmg = document.createElement("span");
      dmg.textContent = r[1] + " " + r[2];
      const notes = document.createElement("span");
      notes.textContent = r[3];
      line.append(name, hit, dmg, notes);
      table.appendChild(line);
    });
    body.appendChild(table);
    body.appendChild(sheetText("Damage numbers are fixed from the weapon table. Attacks are rolled as Attack Check (CM + Prime) plus a d20."));
  } else if (sheetTab === "maneuvers") {
    character.maneuvers.forEach((id) => {
      const m = maneuvers.find((x) => x.id === id);
      if (!m) return;
      const mb = document.createElement("div");
      m.d.forEach((t) => mb.appendChild(sheetText(t)));
      mb.appendChild(sheetText("Enhancements:"));
      m.e.forEach((t) => mb.appendChild(sheetText(t)));
      body.appendChild(accordion("sm-" + m.id, m.name, m.cost, mb));
    });
    if (!character.maneuvers.length) body.appendChild(sheetText("No maneuvers chosen yet."));
  } else if (sheetTab === "features") {
    if (cls) {
      classFeatures[cls.id].filter((f) => f.lv <= character.level).forEach((f, i) => {
        body.appendChild(accordion("sf-" + i, f.name, "Level " + f.lv, sheetText(f.text)));
      });
    }
    selectedTraitList().forEach((t) => {
      const from = ancestries.find((a) => a.id === t.ancId).name;
      body.appendChild(accordion("st-" + t.key, t.name, from, sheetText(t.text)));
    });
    if (character.bgTrait) body.appendChild(accordion("sbg", "Background trait", "", sheetText(character.bgTrait)));
  } else if (sheetTab === "inventory") {
    allGearNames().forEach((n) => body.appendChild(sheetText(n)));
    if (!allGearNames().length) body.appendChild(sheetText("No gear chosen yet."));
    body.appendChild(sheetText("Languages: Common (fluent)" + Object.entries(character.languages).map(([n, v]) => ", " + n + " (" + v + ")").join("")));
  } else {
    const trained = [...allTrades().filter((n) => levelOf("bgTrades", n) > 0 || character.bgTrades.includes(n))];
    trained.forEach((n) => {
      const lv = levelOf("bgTrades", n);
      const key = (tradeAttr[n] || "Intelligence").toLowerCase();
      const bonus = 2 * lv + attrVal(key);
      body.appendChild(skillRow(n, sg(bonus), lv > 0, () => rollD20(n + " check", bonus), (tradeAttr[n] || "Trade").slice(0, 3).toUpperCase()));
    });
    body.appendChild(sheetText("Appearance: " + (character.appearance || "Not written yet")));
    body.appendChild(sheetText("Backstory: " + (character.backstory || "Not written yet")));
  }

  const main = document.createElement("section");
  main.className = "bp bp-main";
  main.append(tabBar, body);
  right.appendChild(main);

  grid.append(left, mid, right);
  charSheetEl.appendChild(grid);
}

const LIB_KEY = "dc20-characters";
let libFilter = "";
let libSort = "newest";

function readLibrary() {
  try {
    return JSON.parse(localStorage.getItem(LIB_KEY) || "[]");
  } catch (e) {
    return [];
  }
}

function writeLibrary(list) {
  try {
    localStorage.setItem(LIB_KEY, JSON.stringify(list));
    return true;
  } catch (e) {
    return false;
  }
}

function saveCharacter() {
  const list = readLibrary();
  const isNew = !character.libId;
  if (isNew) {
    character.libId = "c" + Date.now() + Math.floor(Math.random() * 1000);
  }
  const entry = {
    id: character.libId,
    name: character.name,
    level: character.level,
    classId: character.classId,
    ancestryIds: character.ancestryIds,
    backgroundId: character.backgroundId,
    savedAt: Date.now(),
    data: JSON.parse(JSON.stringify(character))
  };
  const idx = list.findIndex((e) => e.id === character.libId);
  if (idx >= 0) list[idx] = entry;
  else list.push(entry);
  return writeLibrary(list);
}

function loadCharacter(id) {
  const entry = readLibrary().find((e) => e.id === id);
  if (!entry) return false;
  Object.keys(character).forEach((k) => delete character[k]);
  Object.assign(character, JSON.parse(JSON.stringify(entry.data)));
  return true;
}

function openLibrary() {
  mode = "library";
  creatorEl.hidden = true;
  footerEl.hidden = true;
  charSheetEl.hidden = false;
  renderLibrary();
  window.scrollTo({ top: 0 });
}

function newCharacter() {
  Object.keys(character).forEach((k) => delete character[k]);
  Object.assign(character, JSON.parse(JSON.stringify(BLANK)));
  current = 0;
  sheetTab = "actions";
  closeSheet();
}

function openConfirm(text, onYes) {
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.remove("wide");
  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = "Are you sure?";
  const body = introLine(text);
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const yes = document.createElement("button");
  yes.type = "button";
  yes.textContent = "Delete";
  yes.addEventListener("click", () => {
    closeDialog();
    onYes();
  });
  actions.append(cancel, yes);
  dialog.append(title, body, actions);
  overlayEl.hidden = false;
  title.focus();
}

function renderLibrary() {
  charSheetEl.innerHTML = "";
  const list = readLibrary();
  const header = document.createElement("header");
  header.className = "bp-header";
  const who = document.createElement("div");
  const h1 = document.createElement("h1");
  h1.textContent = "My Characters";
  const slots = document.createElement("p");
  slots.className = "bp-sub";
  slots.textContent = "Characters saved: " + list.length;
  who.append(h1, slots);
  const actions = document.createElement("div");
  actions.className = "bp-actions";
  const create = miniButton("Create a character", openChoice);
  actions.append(miniButton("Back to creator", closeSheet), create);
  header.append(who, actions);
  charSheetEl.appendChild(header);

  const tools = document.createElement("div");
  tools.className = "lib-tools";
  const search = document.createElement("input");
  search.type = "text";
  search.placeholder = "Search by name, level, class, species, or background";
  search.value = libFilter;
  search.addEventListener("input", () => {
    libFilter = search.value;
    renderLibrary();
    document.querySelector("#charSheet .lib-tools input").focus();
  });
  const sort = document.createElement("select");
  [["newest", "Created: newest"], ["oldest", "Created: oldest"], ["name", "Name"], ["level", "Level"]].forEach(([v, t]) => {
    const o = document.createElement("option");
    o.value = v;
    o.textContent = t;
    o.selected = libSort === v;
    sort.appendChild(o);
  });
  sort.addEventListener("change", () => {
    libSort = sort.value;
    renderLibrary();
  });
  tools.append(search, sort);
  charSheetEl.appendChild(tools);

  const f = libFilter.trim().toLowerCase();
  const cards = list.filter((e) => {
    const cls = classes.find((c) => c.id === e.classId);
    const anc = (e.ancestryIds || []).map((id) => ancestries.find((a) => a.id === id)?.name || "").join(" ");
    const hay = [e.name, e.level, cls ? cls.name : "", anc].join(" ").toLowerCase();
    return !f || hay.includes(f);
  }).sort((a, b) => {
    if (libSort === "oldest") return a.savedAt - b.savedAt;
    if (libSort === "name") return String(a.name).localeCompare(String(b.name));
    if (libSort === "level") return b.level - a.level;
    return b.savedAt - a.savedAt;
  });

  const grid = document.createElement("div");
  grid.className = "lib-grid";
  cards.forEach((e) => {
    const cls = classes.find((c) => c.id === e.classId);
    const anc = (e.ancestryIds || []).map((id) => ancestries.find((a) => a.id === id)?.name || "").join(" / ");
    const bg = backgroundPresets.find((b) => b.id === e.backgroundId) || (e.data.customBackgrounds || []).find((b) => b.id === e.backgroundId);
    const card = document.createElement("div");
    card.className = "lib-card";
    const top = document.createElement("div");
    top.className = "lib-top";
    const avatar = document.createElement("div");
    avatar.className = "lib-avatar";
    avatar.textContent = (e.name || "?").charAt(0).toUpperCase();
    const info = document.createElement("div");
    const nm = document.createElement("h3");
    nm.textContent = e.name || "Unnamed character";
    const sub = document.createElement("p");
    sub.className = "bp-sub";
    sub.textContent = "Level " + e.level + " | " + (anc || "No ancestry") + " | " + (cls ? cls.name : "No class") + (bg ? " / " + bg.name : "");
    info.append(nm, sub);
    top.append(avatar, info);
    const row = document.createElement("div");
    row.className = "lib-actions";
    const view = document.createElement("button");
    view.type = "button";
    view.textContent = "View";
    view.addEventListener("click", () => {
      if (loadCharacter(e.id)) openSheet();
    });
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => {
      if (loadCharacter(e.id)) {
        current = 0;
        closeSheet();
      }
    });
    const copy = document.createElement("button");
    copy.type = "button";
    copy.textContent = "Copy";
    copy.addEventListener("click", () => {
      const all = readLibrary();
      const data = JSON.parse(JSON.stringify(e.data));
      data.libId = "c" + Date.now() + Math.floor(Math.random() * 1000);
      data.name = (e.name || "Character") + " (copy)";
      all.push({ ...e, id: data.libId, name: data.name, savedAt: Date.now(), data });
      writeLibrary(all);
      renderLibrary();
    });
    const del = document.createElement("button");
    del.type = "button";
    del.className = "danger";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      openConfirm("Delete " + (e.name || "this character") + "? This can't be undone.", () => {
        writeLibrary(readLibrary().filter((x) => x.id !== e.id));
        renderLibrary();
      });
    });
    row.append(view, edit, copy, del);
    card.append(top, row);
    grid.appendChild(card);
  });
  charSheetEl.appendChild(grid);
  if (!cards.length) charSheetEl.appendChild(sheetText(list.length ? "No characters match your search." : "No characters saved yet. Finish a character to save it here."));
}

const QUICK_ATTR = {
  barbarian: ["might", "agility", "charisma", "intelligence"],
  champion: ["might", "agility", "intelligence", "charisma"],
  commander: ["charisma", "might", "intelligence", "agility"],
  hunter: ["agility", "intelligence", "might", "charisma"],
  monk: ["agility", "might", "intelligence", "charisma"],
  rogue: ["agility", "intelligence", "charisma", "might"]
};
const QUICK_SKILL = { barbarian: "Athletics", champion: "Athletics", commander: "Influence", hunter: "Survival", monk: "Acrobatics", rogue: "Stealth" };
const QUICK_BG = { barbarian: "soldier", champion: "soldier", commander: "soldier", hunter: "outlander", monk: "acolyte", rogue: "criminal" };
const QUICK_GEAR = ["rope", "lantern", "rations", "tinderbox", "waterskin"];
const CLASS_ARSENAL = {
  barbarian: ["Greataxe", "Hand Axe", "Javelin"],
  champion: ["Longsword", "Heater Shield", "Longbow"],
  commander: ["Longsword", "Spear", "Light Crossbow"],
  hunter: ["Longbow", "Hand Axe", "Dart"],
  monk: ["Bo Staff", "Sling"],
  rogue: ["Short Sword", "Throwing Dagger", "Hand Crossbow"]
};
let quickState = { name: "", player: "", classId: null };

function openChoice() {
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.remove("wide");
  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = "Create a character";
  const body = introLine("Standard creation takes you through every step yourself. Quick creation asks only for a name, a player name, and a class, then fills in the rest so you can review it before you finish.");
  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const standard = document.createElement("button");
  standard.type = "button";
  standard.className = "secondary";
  standard.textContent = "Standard";
  standard.addEventListener("click", () => {
    closeDialog();
    newCharacter();
  });
  const quick = document.createElement("button");
  quick.type = "button";
  quick.textContent = "Quick";
  quick.addEventListener("click", () => {
    closeDialog();
    openQuick();
  });
  actions.append(cancel, standard, quick);
  dialog.append(title, body, actions);
  overlayEl.hidden = false;
  title.focus();
}

function openQuick() {
  quickState = { name: "", player: "", classId: null };
  mode = "quick";
  creatorEl.hidden = true;
  footerEl.hidden = true;
  charSheetEl.hidden = false;
  renderQuick();
  window.scrollTo({ top: 0 });
}

function quickReady() {
  return quickState.name.trim().length > 0 && quickState.classId !== null;
}

function renderQuick() {
  charSheetEl.innerHTML = "";
  const header = document.createElement("header");
  header.className = "bp-header";
  const who = document.createElement("div");
  const h1 = document.createElement("h1");
  h1.textContent = "Quick creation";
  const sub = document.createElement("p");
  sub.className = "bp-sub";
  sub.textContent = "Pick a name and class. We'll fill in the attributes, ancestry, background, skills, trades, gear, and supplies. You can review and edit everything before you finish.";
  who.append(h1, sub);
  const actions = document.createElement("div");
  actions.className = "bp-actions";
  actions.appendChild(miniButton("Back to library", openLibrary));
  header.append(who, actions);
  charSheetEl.appendChild(header);

  const form = document.createElement("div");
  form.className = "quick-form";
  const nameLabel = document.createElement("label");
  nameLabel.htmlFor = "q-name";
  nameLabel.textContent = "Character name";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.id = "q-name";
  nameInput.maxLength = 40;
  nameInput.autocomplete = "off";
  nameInput.value = quickState.name;
  nameInput.addEventListener("input", () => {
    quickState.name = nameInput.value;
    document.getElementById("q-gen").disabled = !quickReady();
  });
  const playerLabel = document.createElement("label");
  playerLabel.htmlFor = "q-player";
  playerLabel.className = "field-gap";
  playerLabel.textContent = "Player name";
  const playerInput = document.createElement("input");
  playerInput.type = "text";
  playerInput.id = "q-player";
  playerInput.maxLength = 40;
  playerInput.autocomplete = "off";
  playerInput.value = quickState.player;
  playerInput.addEventListener("input", () => {
    quickState.player = playerInput.value;
  });
  form.append(nameLabel, nameInput, playerLabel, playerInput, subhead("Class"));

  const chips = document.createElement("div");
  chips.className = "chip-row";
  classes.forEach((c) => {
    const on = quickState.classId === c.id;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (on ? " on" : "");
    b.setAttribute("aria-pressed", String(on));
    b.textContent = c.name;
    b.addEventListener("click", () => {
      quickState.classId = c.id;
      renderQuick();
    });
    chips.appendChild(b);
  });
  form.appendChild(chips);

  const gen = document.createElement("button");
  gen.type = "button";
  gen.id = "q-gen";
  gen.textContent = "Generate character";
  gen.disabled = !quickReady();
  gen.addEventListener("click", generateQuick);
  form.appendChild(gen);
  charSheetEl.appendChild(form);
}

function generateQuick() {
  const cls = quickState.classId;
  Object.keys(character).forEach((k) => delete character[k]);
  Object.assign(character, JSON.parse(JSON.stringify(BLANK)));
  character.name = quickState.name.trim();
  character.playerName = quickState.player.trim();
  character.classId = cls;
  character.level = 1;

  const order = QUICK_ATTR[cls];
  character.attrMethod = "standard";
  character.pool = [3, 1, 0, -2];
  character.attrIdx = {};
  character.attrExtra = {};
  character.attrInsure = {};
  order.forEach((a, i) => { character.attrIdx[a] = i; });
  character.attrExtra[order[1]] = 1;
  character.attrExtra[order[2]] = 1;

  character.ancestryIds = ["human"];
  character.traits = ["human::Attribute Increase", "human::Skill Expertise", "human::Unbreakable"];
  character.traitChoice = { "human::Attribute Increase": order[1], "human::Skill Expertise": QUICK_SKILL[cls] };

  const preset = backgroundPresets.find((b) => b.id === QUICK_BG[cls]);
  character.backgroundId = preset.id;
  character.bgSkills = preset.skills.slice(0, skillTotal());
  character.bgTrades = preset.trades.slice(0, tradeTotal());
  character.bgSkills.forEach((n) => { character.skillLevels[n] = 1; });
  character.bgTrades.forEach((n) => { character.tradeLevels[n] = 1; });

  const pkg = CLASS_START[cls];
  character.startPicks = {
    arsenal: CLASS_ARSENAL[cls].slice(0, pkg.arsenal),
    armor: "Light Armor",
    tools: pkg.tools.options.slice(0, pkg.tools.count)
  };
  character.gear = QUICK_GEAR.slice();
  character.maneuvers = ["heroic-bash", "parry"];
  character.languages = {};
  current = 4;
  sheetTab = "actions";
  closeSheet();
}

function renderFlavorFields() {
  const field = (id, labelText, key, placeholder, rows) => {
    const label = document.createElement("label");
    label.htmlFor = id;
    label.className = "field-gap";
    label.textContent = labelText;
    const area = document.createElement("textarea");
    area.id = id;
    area.rows = rows;
    area.maxLength = 1000;
    area.placeholder = placeholder;
    area.value = character[key];
    area.addEventListener("input", () => {
      character[key] = area.value;
    });
    return [label, area];
  };
  pageEl.append(subhead("Appearance"));
  pageEl.append(...field("cs-appearance", "What does your character look like?", "appearance", "Height, build, clothing, distinguishing features...", 3));
  pageEl.append(subhead("Backstory"));
  pageEl.append(...field("cs-backstory", "Where did your character come from, and what have they done?", "backstory", "A few sentences about their past...", 5));
}

function renderGearPicker() {
  const list = document.createElement("div");
  list.className = "gear-list";
  gearItems.forEach((item) => {
    const label = document.createElement("label");
    label.className = "gear-item";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = character.gear.includes(item.id);
    box.addEventListener("change", () => {
      character.gear = box.checked
        ? [...character.gear, item.id]
        : character.gear.filter((id) => id !== item.id);
    });
    const text = document.createElement("span");
    text.textContent = item.name;
    label.append(box, text);
    list.appendChild(label);
  });
  pageEl.append(subhead("Choose gear"), list);
}

function openClassDialog(id) {
  const cls = classes.find((c) => c.id === id);
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";

  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = cls.name;

  const intro = document.createElement("p");
  intro.className = "intro";
  intro.textContent = cls.intro;

  const sub = subhead("Level 1 features");
  sub.style.marginTop = "0.75rem";
  const list = document.createElement("ul");
  classFeatures[id].filter((f) => f.lv === 1).forEach((f) => {
    const li = document.createElement("li");
    li.textContent = f.name;
    list.appendChild(li);
  });

  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = "Add class";
  add.addEventListener("click", () => {
    character.classId = id;
    trimManeuvers();
    overlayEl.hidden = true;
    renderPage();
    updateButtons();
    openClassBuilder(true);
  });
  actions.append(cancel, add);

  dialog.append(title, intro, sub, list, actions);
  overlayEl.hidden = false;
  title.focus();
}

function closeDialog() {
  overlayEl.hidden = true;
  document.getElementById("dialog").classList.remove("wide");
  renderPage();
  updateButtons();
}

function renderClassPicker() {
  const list = document.createElement("div");
  list.className = "card-list";
  classes.forEach((cls) => {
    const isChosen = character.classId === cls.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "class-choice" + (isChosen ? " chosen" : "");
    const name = document.createElement("strong");
    name.textContent = cls.name + (isChosen ? " (selected)" : "");
    const intro = document.createElement("span");
    intro.textContent = cls.intro;
    btn.append(name, intro);
    btn.addEventListener("click", () => openClassDialog(cls.id));
    list.appendChild(btn);
  });
  pageEl.append(subhead("Choose a class"), list);
}

function accordion(key, title, meta, body) {
  const d = document.createElement("details");
  d.className = "acc";
  d.open = Boolean(openSections[key]);
  d.addEventListener("toggle", () => {
    openSections[key] = d.open;
  });
  const s = document.createElement("summary");
  const t = document.createElement("strong");
  t.textContent = title;
  const m = document.createElement("span");
  m.className = "acc-meta";
  m.textContent = meta;
  s.append(t, m);
  const b = document.createElement("div");
  b.className = "acc-body";
  if (typeof body === "string") b.textContent = body;
  else b.appendChild(body);
  d.append(s, b);
  return d;
}

function maneuverRow(m, cap) {
  const chosen = character.maneuvers.includes(m.id);
  const full = !chosen && character.maneuvers.length >= cap;
  const row = document.createElement("details");
  row.className = "mrow" + (chosen ? " chosen" : "");
  row.open = Boolean(openSections["m-" + m.id]);
  row.addEventListener("toggle", () => {
    openSections["m-" + m.id] = row.open;
  });

  const head = document.createElement("summary");
  const name = document.createElement("strong");
  name.textContent = m.name;
  const cost = document.createElement("span");
  cost.className = "cost";
  cost.textContent = m.cost;
  const learn = document.createElement("button");
  learn.type = "button";
  learn.className = "learn-btn" + (chosen ? " learned" : "");
  learn.textContent = chosen ? "Learned" : "Learn";
  learn.disabled = full;
  learn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    character.maneuvers = chosen
      ? character.maneuvers.filter((id) => id !== m.id)
      : [...character.maneuvers, m.id];
    refreshBuilder();
    updateButtons();
  });
  head.append(name, cost, learn);

  const body = document.createElement("div");
  body.className = "mrow-body";
  m.d.forEach((text) => {
    const p = document.createElement("p");
    p.textContent = text;
    body.appendChild(p);
  });
  const enhTitle = document.createElement("p");
  enhTitle.innerHTML = "<strong>Enhancements</strong>";
  body.appendChild(enhTitle);
  m.e.forEach((text) => {
    const p = document.createElement("p");
    p.className = "enh";
    const idx = text.indexOf(": ");
    const label = document.createElement("strong");
    label.textContent = text.slice(0, idx) + ": ";
    p.append(label, document.createTextNode(text.slice(idx + 2)));
    body.appendChild(p);
  });

  row.append(head, body);
  return row;
}

function renderClassPanel() {
  if (character.classId === null) return;
  const cls = classes.find((c) => c.id === character.classId);
  const card = document.createElement("div");
  card.className = "class-summary field-gap";
  const name = document.createElement("strong");
  name.textContent = cls.name + ", level " + character.level;
  const count = document.createElement("span");
  count.className = "desc";
  count.textContent = "Maneuvers chosen: " + character.maneuvers.length + " of " + maneuverCap();
  const edit = document.createElement("button");
  edit.type = "button";
  edit.className = "secondary";
  edit.textContent = "Edit features and maneuvers";
  edit.addEventListener("click", () => openClassBuilder(true));
  card.append(name, count, edit);
  pageEl.append(subhead("Your class"), card);
}

function refreshBuilder() {
  const dialog = document.getElementById("dialog");
  const top = dialog.scrollTop;
  openClassBuilder(false);
  dialog.scrollTop = top;
}

function openClassBuilder(focusTitle) {
  const cls = classes.find((c) => c.id === character.classId);
  const cap = maneuverCap();
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.add("wide");

  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = cls.name;

  const levelLabel = document.createElement("label");
  levelLabel.htmlFor = "builder-level";
  levelLabel.textContent = "Character level";
  const levelSelect = document.createElement("select");
  levelSelect.id = "builder-level";
  for (let n = 1; n <= 10; n++) {
    const opt = document.createElement("option");
    opt.value = String(n);
    opt.textContent = String(n);
    opt.selected = n === character.level;
    levelSelect.appendChild(opt);
  }
  levelSelect.addEventListener("change", () => {
    character.level = Number(levelSelect.value);
    trimManeuvers();
    refreshBuilder();
  });

  const body = document.createElement("div");
  body.className = "builder-body";
  classFeatures[character.classId]
    .filter((f) => f.lv <= character.level)
    .forEach((f, i) => body.appendChild(accordion("feat-" + i, f.name, "Level " + f.lv, f.text)));

  const wrap = document.createElement("div");
  maneuverGroups.forEach((group) => {
    const head = document.createElement("h4");
    head.className = "group-head";
    head.textContent = group;
    wrap.appendChild(head);
    maneuvers
      .filter((m) => m.group === group)
      .forEach((m) => wrap.appendChild(maneuverRow(m, cap)));
  });
  body.appendChild(
    accordion("maneuvers", "Maneuvers", character.maneuvers.length + " of " + cap + " chosen", wrap)
  );

  const done = document.createElement("button");
  done.type = "button";
  done.textContent = "Done";
  done.addEventListener("click", closeDialog);
  const head = document.createElement("div");
  head.className = "builder-head";
  head.append(title, done);

  dialog.append(head, levelLabel, levelSelect, body);
  overlayEl.hidden = false;
  if (focusTitle) title.focus();
}

function parseTraits(a) {
  return a.t.map((row) => {
    const parts = row.split("|");
    return { key: a.id + "::" + parts[1], ancId: a.id, kind: parts[0], name: parts[1], v: Number(parts[2]), text: parts[3] };
  });
}

function selectedTraitList() {
  return ancestries.flatMap(parseTraits).filter((t) =>
    t.kind === "g" ? character.ancestryIds.includes(t.ancId) : character.traits.includes(t.key)
  );
}

function pointsTotal() {
  return selectedTraitList().reduce((n, t) => n + t.v, 0);
}

function negativeTotal() {
  return selectedTraitList().filter((t) => t.v < 0).reduce((n, t) => n - t.v, 0);
}

function minorTotal() {
  return selectedTraitList().filter((t) => t.v === 0 && t.kind !== "g").length;
}

function toggleAncestry(id) {
  if (character.ancestryIds.includes(id)) {
    character.ancestryIds = character.ancestryIds.filter((x) => x !== id);
    character.traits = character.traits.filter((k) => !k.startsWith(id + "::"));
  } else if (character.ancestryIds.length < 2) {
    character.ancestryIds = [...character.ancestryIds, id];
  }
  renderPage();
  updateButtons();
}

const CHOICE_TRAITS = { "Attribute Increase": "attr", "Attribute Decrease": "attr", "Skill Expertise": "skill", "Trade Expertise": "trade" };
const FIXED_DECREASE = { "Might Decrease": "might", "Agility Decrease": "agility", "Charisma Decrease": "charisma", "Intelligence Decrease": "intelligence" };

function traitDelta(a) {
  return selectedTraitList().reduce((n, t) => {
    if (FIXED_DECREASE[t.name] === a) return n - 1;
    if (CHOICE_TRAITS[t.name] === "attr" && character.traitChoice[t.key] === a) {
      return n + (t.name === "Attribute Increase" ? 1 : -1);
    }
    return n;
  }, 0);
}

function traitMastery(list) {
  const name = list === "bgSkills" ? "Skill Expertise" : "Trade Expertise";
  const m = {};
  selectedTraitList().forEach((t) => {
    const pick = character.traitChoice[t.key];
    if (t.name === name && pick) m[pick] = (m[pick] || 0) + 1;
  });
  return m;
}

function choiceSelect(t) {
  const kind = CHOICE_TRAITS[t.name];
  const options = kind === "attr" ? ATTR.map((a) => [a, ATTR_LABEL[a]])
    : kind === "skill" ? skillList.map((n) => [n, n])
    : allTrades().map((n) => [n, n]);
  const wrap = document.createElement("div");
  wrap.className = "field-gap";
  const label = document.createElement("label");
  label.textContent = kind === "attr" ? "Choose the attribute" : kind === "skill" ? "Choose the skill" : "Choose the trade";
  const sel = document.createElement("select");
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "Choose";
  sel.appendChild(none);
  options.forEach(([value, text]) => {
    const o = document.createElement("option");
    o.value = value;
    o.textContent = text;
    o.selected = character.traitChoice[t.key] === value;
    sel.appendChild(o);
  });
  sel.addEventListener("change", () => {
    character.traitChoice[t.key] = sel.value || null;
    renderPage();
    updateButtons();
  });
  wrap.append(label, sel);
  return wrap;
}

function traitRow(t) {
  const on = character.traits.includes(t.key);
  const nameTaken = !on && character.traits.some((k) => k.split("::")[1] === t.name);
  const minorFull = !on && t.v === 0 && minorTotal() >= 1;
  const negFull = !on && t.v < 0 && negativeTotal() - t.v > 2;
  const row = document.createElement("details");
  row.className = "mrow" + (on ? " chosen" : "");
  row.open = Boolean(openSections["t-" + t.key]);
  row.addEventListener("toggle", () => {
    openSections["t-" + t.key] = row.open;
  });
  const head = document.createElement("summary");
  const name = document.createElement("strong");
  name.textContent = t.name;
  const cost = document.createElement("span");
  cost.className = "cost";
  const kind = t.kind === "d" ? "Default" : "Expanded";
  const value = t.v > 0 ? "cost " + t.v : t.v < 0 ? "gain " + (-t.v) : "minor";
  cost.textContent = kind + " \u00b7 " + value;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "learn-btn" + (on ? " learned" : "");
  btn.textContent = on ? "Chosen" : "Choose";
  btn.disabled = nameTaken || minorFull || negFull;
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    character.traits = on
      ? character.traits.filter((k) => k !== t.key)
      : [...character.traits, t.key];
    renderPage();
    updateButtons();
  });
  head.append(name, cost, btn);
  const body = document.createElement("div");
  body.className = "mrow-body";
  const p = document.createElement("p");
  p.textContent = t.text;
  body.appendChild(p);
  if (on && CHOICE_TRAITS[t.name]) body.appendChild(choiceSelect(t));
  row.append(head, body);
  return row;
}

function grantedRow(t) {
  const row = document.createElement("details");
  row.className = "mrow chosen";
  row.open = Boolean(openSections["t-" + t.key]);
  row.addEventListener("toggle", () => {
    openSections["t-" + t.key] = row.open;
  });
  const head = document.createElement("summary");
  const name = document.createElement("strong");
  name.textContent = t.name;
  const cost = document.createElement("span");
  cost.className = "cost";
  cost.textContent = "Granted \u00b7 minor";
  head.append(name, cost);
  const body = document.createElement("div");
  body.className = "mrow-body";
  const p = document.createElement("p");
  p.textContent = t.text;
  body.appendChild(p);
  row.append(head, body);
  return row;
}

const CLASS_MOVEMENT = {
  barbarian: [{ name: "Berserker", v: 1, lv: 1 }],
  monk: [{ name: "Monk Training (Step of the Wind)", v: 1, lv: 1 }]
};

function movementLines() {
  const traits = selectedTraitList();
  let speed = 5;
  const parts = [];
  traits.forEach((t) => {
    if (t.name === "Speed Increase" || t.name === "Short-Legged") {
      const from = ancestries.find((a) => a.id === t.ancId).name;
      speed += t.v;
      parts.push(t.name + " from " + from + " (" + (t.v > 0 ? "+" : "") + t.v + ")");
    }
  });
  (CLASS_MOVEMENT[character.classId] || []).forEach((f) => {
    if (character.level >= f.lv) {
      speed += f.v;
      parts.push(f.name + " (+" + f.v + ")");
    }
  });
  const lines = ["Move Speed: " + Math.max(0, speed) + " Spaces (base 5" + parts.map((x) => ", " + x).join("") + ")."];

  const other = traits.filter((t) => /Climb|Swim|Burrow|Glide|Flight/.test(t.name)).map((t) => t.name);
  if (other.length) lines.push("Other movement from traits: " + other.join(", ") + ". Each one gives its own speed, as described in the trait.");

  const jumper = traits.some((t) => t.name === "Jumper") ? 2 : 0;
  const monk = character.classId === "monk" && character.level >= 1 ? 1 : 0;
  const agility = attrVal("agility");
  const jump = Math.max(1, agility + jumper + monk);
  lines.push("Jump Distance: " + jump + " Spaces (Agility " + agility + (jumper + monk ? ", plus " + (jumper + monk) + " from traits or class" : "") + ").");
  return lines;
}

function openAncestryDialog(a) {
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.remove("wide");
  const traits = parseTraits(a);
  const defaults = traits.filter((t) => t.kind === "d").length;
  const expanded = traits.filter((t) => t.kind === "e").length;
  const speedTraits = traits.filter((t) => /Speed|Short-Legged|Sprint|Flight|Climb|Swim|Burrow|Glide/.test(t.name));

  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = a.name;

  const base = introLine("Starts with Medium Size (or Small with the Small-Sized trait), a Speed of 5 Spaces, and the Humanoid creature type.");
  const counts = introLine(defaults + " default traits and " + expanded + " expanded traits. You choose which ones to take after confirming.");

  const speedHead = subhead("Traits that change speed");
  const list = document.createElement("ul");
  if (speedTraits.length === 0) {
    list.style.display = "none";
  }
  speedTraits.forEach((t) => {
    const li = document.createElement("li");
    const value = t.v > 0 ? "cost " + t.v : t.v < 0 ? "gain " + (-t.v) : "minor";
    li.textContent = t.name + " (" + value + "): " + t.text;
    list.appendChild(li);
  });
  const none = speedTraits.length === 0 ? introLine("None. Your speed stays at 5 Spaces from this ancestry alone.") : null;

  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const confirm = document.createElement("button");
  confirm.type = "button";
  confirm.textContent = "Confirm";
  confirm.addEventListener("click", () => {
    closeDialog();
    toggleAncestry(a.id);
  });
  actions.append(cancel, confirm);

  dialog.append(title, base, counts, speedHead);
  if (none) dialog.appendChild(none);
  else dialog.appendChild(list);
  dialog.appendChild(actions);
  overlayEl.hidden = false;
  title.focus();
}

function renderAncestryPicker() {
  pageEl.appendChild(subhead("Choose your ancestry (1 or 2)"));
  const chips = document.createElement("div");
  chips.className = "chip-row";
  ancestries.forEach((a) => {
    const on = character.ancestryIds.includes(a.id);
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (on ? " on" : "");
    b.setAttribute("aria-pressed", String(on));
    b.textContent = a.name;
    b.disabled = !on && character.ancestryIds.length >= 2;
    b.addEventListener("click", () => (on ? toggleAncestry(a.id) : openAncestryDialog(a)));
    chips.appendChild(b);
  });
  pageEl.appendChild(chips);

  const status = document.createElement("p");
  status.className = "intro";
  status.textContent = "Points: " + pointsTotal() + " of 5 (must total exactly 5). Negative gain: " + negativeTotal() + " of 2. Minor traits: " + minorTotal() + " of 1.";
  pageEl.appendChild(status);
  movementLines().forEach((l) => pageEl.appendChild(introLine(l)));

  character.ancestryIds.forEach((id) => {
    const a = ancestries.find((x) => x.id === id);
    pageEl.appendChild(subhead(a.name + " traits"));
    parseTraits(a).forEach((t) => pageEl.appendChild(t.kind === "g" ? grantedRow(t) : traitRow(t)));
  });
}

function allTrades() { return [...tradeList, ...character.customTrades.map((t) => t.name)]; }
function skillTotal() { return 5 + attrVal("intelligence"); }
function tradeTotal() { return 3 + 2 * character.skillConv; }
function languageTotal() { return 2 + 2 * character.tradeConv; }
const ATTR = ["might", "agility", "charisma", "intelligence"];
const ATTR_LABEL = { might: "Might", agility: "Agility", charisma: "Charisma", intelligence: "Intelligence" };
const STANDARD_ARRAY = [3, 1, 0, -2];

function attrLimit() {
  const lv = character.level;
  return lv >= 20 ? 7 : lv >= 15 ? 6 : lv >= 10 ? 5 : lv >= 5 ? 4 : 3;
}

function attrBase(a) {
  if (character.attrMethod === "point") return character.pointBuy[a];
  const i = character.attrIdx[a];
  return i === undefined ? null : character.pool[i];
}

function attrVal(a) {
  const b = attrBase(a);
  return b === null ? 0 : b + (character.attrExtra[a] || 0) + (character.attrInsure[a] || 0) + traitDelta(a);
}

function primeVal() {
  return Math.max(...ATTR.map(attrVal));
}

function checkText(level, meta) {
  const bonus = 2 * level;
  const key = meta === "Prime" ? null : (meta || "").toLowerCase();
  if (key === null || ATTR.includes(key)) {
    const av = key === null ? primeVal() : attrVal(key);
    const name = key === null ? "Prime" : ATTR_LABEL[key];
    return "Check: " + (bonus + av) + " (+" + bonus + " mastery, " + (av >= 0 ? "+" : "") + av + " " + name + ").";
  }
  return "Check: +" + bonus + " from mastery, plus your attribute score.";
}

function chooseAttrMethod(m) {
  character.attrMethod = m;
  character.pool = m === "standard" ? [...STANDARD_ARRAY] : m === "roll" ? [0, 0, 0, 0] : [];
  character.attrIdx = {};
  character.attrExtra = {};
  character.attrInsure = {};
  character.pointBuy = { might: -2, agility: -2, charisma: -2, intelligence: -2 };
  renderPage();
  updateButtons();
}

function adjustPointBuy(a, d) {
  const spent = ATTR.reduce((n, x) => n + character.pointBuy[x] + 2, 0);
  if (d > 0 && spent < 12 && character.pointBuy[a] < attrLimit()) character.pointBuy[a] += 1;
  if (d < 0 && character.pointBuy[a] > -2) character.pointBuy[a] -= 1;
  renderPage();
  updateButtons();
}

function adjustExtra(a, d) {
  const spent = Object.values(character.attrExtra).reduce((n, v) => n + Math.max(0, v), 0);
  if (d > 0 && spent < 2 && attrBase(a) !== null && attrVal(a) < attrLimit()) {
    character.attrExtra[a] = (character.attrExtra[a] || 0) + 1;
  }
  if (d < 0 && (character.attrExtra[a] || 0) > 0) character.attrExtra[a] -= 1;
  renderPage();
  updateButtons();
}

function useInsurance() {
  const hi = ATTR.reduce((b, a) => (attrVal(a) > attrVal(b) ? a : b), ATTR[0]);
  if (attrVal(hi) >= attrLimit()) return;
  const lo = ATTR.filter((a) => a !== hi && attrVal(a) > -2).sort((x, y) => attrVal(y) - attrVal(x))[0];
  if (!lo) return;
  character.attrInsure[lo] = (character.attrInsure[lo] || 0) - 1;
  character.attrInsure[hi] = (character.attrInsure[hi] || 0) + 1;
  renderPage();
  updateButtons();
}

function miniButton(text, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "secondary";
  b.textContent = text;
  b.addEventListener("click", onClick);
  return b;
}

function attrLine(a, controls) {
  const row = document.createElement("div");
  row.className = "gear-item";
  const name = document.createElement("strong");
  name.textContent = ATTR_LABEL[a];
  name.style.flex = "1";
  const val = document.createElement("span");
  val.textContent = attrBase(a) === null ? "not set" : (attrVal(a) >= 0 ? "+" : "") + attrVal(a);
  row.append(name, ...controls, val);
  return row;
}

function poolControls(a) {
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", ATTR_LABEL[a]);
  const none = document.createElement("option");
  none.value = "";
  none.textContent = "Choose";
  sel.appendChild(none);
  character.pool.forEach((v, i) => {
    const o = document.createElement("option");
    o.value = String(i);
    o.textContent = String(v);
    o.disabled = ATTR.some((x) => x !== a && character.attrIdx[x] === i);
    o.selected = character.attrIdx[a] === i;
    sel.appendChild(o);
  });
  sel.addEventListener("change", () => {
    if (sel.value === "") delete character.attrIdx[a];
    else character.attrIdx[a] = Number(sel.value);
    renderPage();
    updateButtons();
  });
  const controls = [sel];
  if (attrBase(a) !== null) {
    controls.push(miniButton("-", () => adjustExtra(a, -1)), miniButton("+", () => adjustExtra(a, 1)));
  }
  return controls;
}

function renderAttributes() {
  pageEl.appendChild(subhead("Starting method"));
  const chips = document.createElement("div");
  chips.className = "chip-row";
  [["standard", "Standard Array"], ["point", "Point Buy"], ["roll", "Roll Method"]].forEach(([key, label]) => {
    const on = character.attrMethod === key;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip" + (on ? " on" : "");
    b.setAttribute("aria-pressed", String(on));
    b.textContent = label;
    b.addEventListener("click", () => chooseAttrMethod(key));
    chips.appendChild(b);
  });
  pageEl.appendChild(chips);

  const cap = attrLimit();
  if (character.attrMethod === null) {
    pageEl.appendChild(introLine("Pick a method. At your current level, attributes can't go above " + cap + "."));
    return;
  }

  if (character.attrMethod === "point") {
    const spent = ATTR.reduce((n, x) => n + character.pointBuy[x] + 2, 0);
    pageEl.appendChild(introLine("Points left: " + (12 - spent) + " of 12. Each attribute stays between -2 and " + cap + "."));
    ATTR.forEach((a) => pageEl.appendChild(attrLine(a, [
      miniButton("-", () => adjustPointBuy(a, -1)),
      miniButton("+", () => adjustPointBuy(a, 1))
    ])));
  } else {
    if (character.attrMethod === "roll") {
      pageEl.appendChild(introLine("Enter your four results, or let the page roll them for you."));
      const rolls = document.createElement("div");
      rolls.className = "tabs";
      character.pool.forEach((v, i) => {
        const n = document.createElement("input");
        n.type = "number";
        n.min = "-2";
        n.max = "3";
        n.value = String(v);
        n.setAttribute("aria-label", "Roll " + (i + 1));
        n.style.width = "5rem";
        n.addEventListener("change", () => {
          character.pool[i] = Math.min(3, Math.max(-2, Number(n.value) || 0));
          renderPage();
          updateButtons();
        });
        rolls.appendChild(n);
      });
      pageEl.appendChild(rolls);
      pageEl.appendChild(miniButton("Roll 1d6-3 four times for me", () => {
        character.pool = character.pool.map(() => Math.floor(Math.random() * 6) + 1 - 3);
        renderPage();
        updateButtons();
      }));
    }
    pageEl.appendChild(introLine("Assign each value to an attribute, then spend 2 extra points (up to " + cap + ")."));
    ATTR.forEach((a) => pageEl.appendChild(attrLine(a, poolControls(a))));
    const extraSpent = Object.values(character.attrExtra).reduce((n, v) => n + Math.max(0, v), 0);
    pageEl.appendChild(introLine("Extra points left: " + (2 - extraSpent) + " of 2."));
    if (character.attrMethod === "roll" && ATTR.every((a) => attrBase(a) !== null) && primeVal() < 3) {
      pageEl.appendChild(miniButton("Use Prime Modifier Insurance (move 1 point to your highest)", useInsurance));
    }
  }

  const cm = Math.ceil(character.level / 2);
  pageEl.appendChild(subhead("Derived from attributes"));
  const hpMod = selectedTraitList().reduce((n, t) => n + (t.name === "Tough" ? 1 : t.name === "Frail" ? -2 : 0), 0);
  const sign = (v) => (v >= 0 ? "+" : "") + v;
  pageEl.appendChild(introLine("Prime Modifier " + primeVal() + " (your highest attribute)."));
  pageEl.appendChild(introLine("Combat Mastery " + cm + " (half your level, rounded up)."));
  pageEl.appendChild(introLine("Max HP: class 8 + Might (" + sign(attrVal("might")) + ") + ancestry traits (" + sign(hpMod) + ") = " + (8 + attrVal("might") + hpMod) + " at level 1."));
  pageEl.appendChild(introLine("PD = 8 + Combat Mastery + Agility + Intelligence = " + (8 + cm + attrVal("agility") + attrVal("intelligence")) + " before bonuses."));
  pageEl.appendChild(introLine("AD = 8 + Combat Mastery + Might + Charisma = " + (8 + cm + attrVal("might") + attrVal("charisma")) + " before bonuses."));
  pageEl.appendChild(introLine("Grit Points = 2 + Charisma = " + Math.max(0, 2 + attrVal("charisma")) + "."));
  movementLines().forEach((l) => pageEl.appendChild(introLine(l)));
}

const LEVEL_NAMES = ["Untrained", "Novice", "Adept", "Expert", "Master", "Grandmaster"];

function masteryMaps(list) {
  return list === "bgSkills"
    ? [character.skillLevels, character.skillBoost]
    : [character.tradeLevels, character.tradeBoost];
}

function baseLimit() {
  const lv = character.level;
  return lv >= 20 ? 5 : lv >= 15 ? 4 : lv >= 10 ? 3 : lv >= 5 ? 2 : 1;
}

function limitOf(list, name) {
  return Math.min(5, baseLimit() + (masteryMaps(list)[1][name] || 0) + (traitMastery(list)[name] || 0));
}

function levelOf(list, name) {
  return (masteryMaps(list)[0][name] || 0) + (traitMastery(list)[name] || 0);
}

function usedPoints(list) {
  const [levels, boost] = masteryMaps(list);
  return character[list].reduce((n, name) => n + (levels[name] || 0) + (boost[name] || 0), 0);
}

function pointsFree(list) {
  return list === "bgSkills" ? skillsUsed() < skillTotal() : tradesUsed() < tradeTotal();
}

function changeMastery(list, name, action) {
  const [levels, boost] = masteryMaps(list);
  if (action === "level" && levels[name] < limitOf(list, name) && pointsFree(list)) {
    levels[name] += 1;
  }
  if (action === "limit" && limitOf(list, name) < 5 && pointsFree(list)) {
    boost[name] = (boost[name] || 0) + 1;
  }
  if (action === "down" && (levels[name] || 0) > 1) levels[name] -= 1;
  if (action === "downLimit" && (boost[name] || 0) > 0) boost[name] -= 1;
  renderPage();
  updateButtons();
}

function skillsUsed() { return usedPoints("bgSkills") + character.skillConv; }
function tradesUsed() { return usedPoints("bgTrades") + character.tradeConv; }

function backgroundOk() {
  return character.backgroundId !== null && skillsUsed() <= skillTotal() && tradesUsed() <= tradeTotal();
}

function introLine(text) {
  const p = document.createElement("p");
  p.className = "intro";
  p.textContent = text;
  return p;
}

function chooseBackground(b) {
  character.backgroundId = b.id;
  character.skillConv = 0;
  character.tradeConv = 0;
  character.bgSkills = b.skills ? [...b.skills] : [];
  character.bgTrades = b.trades ? [...b.trades] : [];
  character.skillLevels = Object.fromEntries(character.bgSkills.map((n) => [n, 1]));
  character.tradeLevels = Object.fromEntries(character.bgTrades.map((n) => [n, 1]));
  character.skillBoost = {};
  character.tradeBoost = {};
  renderPage();
  updateButtons();
}

function toggleBgPick(list, name) {
  const [levels, boost] = masteryMaps(list);
  if (character[list].includes(name)) {
    character[list] = character[list].filter((x) => x !== name);
    delete levels[name];
    delete boost[name];
  } else {
    character[list] = [...character[list], name];
    levels[name] = 1;
  }
  renderPage();
  updateButtons();
}

function pickRow(list, name, full) {
  const chosen = character[list].includes(name);
  const label = document.createElement("label");
  label.className = "gear-item";
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = chosen;
  box.disabled = character.backgroundId === null || (!chosen && full);
  box.addEventListener("change", () => toggleBgPick(list, name));
  const text = document.createElement("span");
  text.textContent = name;
  label.append(box, text);
  return label;
}

function draftRow(name, arr, max, onChange) {
  const chosen = arr.includes(name);
  const label = document.createElement("label");
  label.className = "gear-item";
  const box = document.createElement("input");
  box.type = "checkbox";
  box.checked = chosen;
  box.disabled = !chosen && arr.length >= max;
  box.addEventListener("change", () => onChange(name, box.checked));
  const text = document.createElement("span");
  text.textContent = name;
  label.append(box, text);
  return label;
}

function openBackgroundDialog(existing) {
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.add("wide");
  let draftSkills = existing ? [...existing.skills] : [];
  let draftTrades = existing ? [...existing.trades] : [];

  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = existing ? "Edit background" : "Create a background";

  const nameLabel = document.createElement("label");
  nameLabel.htmlFor = "cb-name";
  nameLabel.className = "field-gap";
  nameLabel.textContent = "Name";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.id = "cb-name";
  nameInput.maxLength = 40;
  nameInput.placeholder = "For example, River Smuggler";
  nameInput.autocomplete = "off";
  nameInput.value = existing ? existing.name : "";

  const descLabel = document.createElement("label");
  descLabel.htmlFor = "cb-desc";
  descLabel.className = "field-gap";
  descLabel.textContent = "Description";
  const descInput = document.createElement("textarea");
  descInput.id = "cb-desc";
  descInput.rows = 3;
  descInput.maxLength = 400;
  descInput.value = existing ? existing.summary : "";

  const skillHead = subhead("Skills");
  const skillStatus = introLine("");
  const skillsBox = document.createElement("div");
  skillsBox.className = "gear-list";
  const tradeHead = subhead("Trades");
  const tradeStatus = introLine("");
  const tradesBox = document.createElement("div");
  tradesBox.className = "gear-list";

  function drawPicks() {
    skillStatus.textContent = "Chosen " + draftSkills.length + " of " + skillTotal() + " skill points.";
    tradeStatus.textContent = "Chosen " + draftTrades.length + " of " + tradeTotal() + " trade points.";
    skillsBox.innerHTML = "";
    tradesBox.innerHTML = "";
    skillList.forEach((name) => skillsBox.appendChild(draftRow(name, draftSkills, skillTotal(), (n, on) => {
      draftSkills = on ? [...draftSkills, n] : draftSkills.filter((x) => x !== n);
      drawPicks();
    })));
    allTrades().forEach((name) => tradesBox.appendChild(draftRow(name, draftTrades, tradeTotal(), (n, on) => {
      draftTrades = on ? [...draftTrades, n] : draftTrades.filter((x) => x !== n);
      drawPicks();
    })));
  }
  drawPicks();

  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const save = document.createElement("button");
  save.type = "button";
  save.textContent = existing ? "Save changes" : "Add background";
  save.addEventListener("click", () => {
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      return;
    }
    const bg = {
      id: existing ? existing.id : "custom-" + Date.now(),
      name,
      summary: descInput.value.trim() || "Custom background.",
      skills: [...draftSkills],
      trades: [...draftTrades]
    };
    character.customBackgrounds = existing
      ? character.customBackgrounds.map((b) => (b.id === bg.id ? bg : b))
      : [...character.customBackgrounds, bg];
    closeDialog();
    chooseBackground(bg);
  });
  actions.append(cancel, save);

  dialog.append(title, nameLabel, nameInput, descLabel, descInput, skillHead, skillStatus, skillsBox, tradeHead, tradeStatus, tradesBox, actions);
  overlayEl.hidden = false;
  title.focus();
}

function openTradeDialog() {
  const dialog = document.getElementById("dialog");
  dialog.innerHTML = "";
  dialog.classList.remove("wide");

  const title = document.createElement("h2");
  title.id = "dlg-title";
  title.tabIndex = -1;
  title.textContent = "Create a trade";

  const nameLabel = document.createElement("label");
  nameLabel.htmlFor = "ct-name";
  nameLabel.className = "field-gap";
  nameLabel.textContent = "Name";
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.id = "ct-name";
  nameInput.maxLength = 40;
  nameInput.placeholder = "For example, Ropework";
  nameInput.autocomplete = "off";

  const descLabel = document.createElement("label");
  descLabel.htmlFor = "ct-desc";
  descLabel.className = "field-gap";
  descLabel.textContent = "Description";
  const descInput = document.createElement("textarea");
  descInput.id = "ct-desc";
  descInput.rows = 3;
  descInput.maxLength = 400;

  const actions = document.createElement("div");
  actions.className = "dialog-actions";
  const cancel = document.createElement("button");
  cancel.type = "button";
  cancel.className = "secondary";
  cancel.textContent = "Cancel";
  cancel.addEventListener("click", closeDialog);
  const add = document.createElement("button");
  add.type = "button";
  add.textContent = "Add trade";
  add.addEventListener("click", () => {
    const name = nameInput.value.trim();
    if (!name || allTrades().includes(name)) {
      nameInput.focus();
      return;
    }
    character.customTrades = [...character.customTrades, {
      id: "trade-" + Date.now(),
      name,
      summary: descInput.value.trim() || "Custom trade."
    }];
    if (character.backgroundId !== null && tradesUsed() < tradeTotal()) {
      character.bgTrades = [...character.bgTrades, name];
    }
    closeDialog();
  });
  actions.append(cancel, add);

  dialog.append(title, nameLabel, nameInput, descLabel, descInput, actions);
  overlayEl.hidden = false;
  title.focus();
}

const skillAttr = {
  Athletics: "Might", Intimidation: "Might",
  Acrobatics: "Agility", Trickery: "Agility", Stealth: "Agility",
  Animal: "Charisma", Influence: "Charisma", Insight: "Charisma",
  Investigation: "Intelligence", Medicine: "Intelligence", Survival: "Intelligence",
  Awareness: "Prime"
};
const tradeAttr = {
  Arcana: "Intelligence", History: "Intelligence", Nature: "Intelligence",
  Occultism: "Intelligence", Religion: "Intelligence"
};
const infoText = {
  Athletics: "Physical prowess in difficult circumstances. Used for climbing a sheer or slippery surface, swimming in treacherous water, jumping farther than your Jump Distance, and Grappling another creature or avoiding being Grappled.",
  Intimidation: "Influencing a creature through threats and hostile action. Used to threaten violence to scare someone into doing something, and to boss someone around with your intimidating strength.",
  Acrobatics: "Flexibility, nimbleness, and balance. Used to stay upright on a rocking boat or a tightrope, jump farther than your Jump Distance, and perform stunts like flips, dives, and rolls.",
  Trickery: "Non-verbal deception and physical sleight of hand. Used to pickpocket something, conceal an object on your person, forge documents that look legitimate, and deploy or disarm a trap with steady hands.",
  Stealth: "Avoiding being seen or heard. Used to move quietly past creatures so they don't notice you, and to Hide so a creature can't see you.",
  Animal: "Interactions with Beasts. Used to calm a startled Beast, and to train, domesticate, or command a wild one.",
  Influence: "Manipulating a creature's behavior with arguments built on truth, half-truths, or lies. Used to convince someone, mislead them with claims or promises you don't intend to keep, inspire a group with a speech, and negotiate peace or hostility between factions.",
  Insight: "Discerning intentions from body language, facial cues, mannerisms, or a gut feeling. Used to tell whether a creature is truthful, deceptive, or hiding something, and whether a threat is a bluff or real.",
  Investigation: "Searching with your senses for things that aren't readily visible, then working out how they function. Used to find hidden objects, secret doors, weak points in structures, and traps, and to research information in scrolls, manuscripts, and books.",
  Medicine: "Medical knowledge and application. Used to treat a wounded creature, diagnose an illness, find the cause or cure of a poison, disease, or injury, and determine the cause or time of a creature's death.",
  Survival: "Surviving in the wilderness. Used to track a creature, find food and water, harvest materials from slain creatures, navigate uncharted territory (including paths and hazards such as quicksand), and predict the weather for the next 24 hours.",
  Awareness: "Detecting the presence of creatures and objects with your senses. Used to spot something easy to miss, hear a conversation through a closed door, and smell an odd or recognizable scent. Uses your Prime Attribute, which is your highest Attribute.",
  Arcana: "Knowledge trade. Recalls information about arcane magic, spells, items, runes, glyphs, and symbols, creatures such as Constructs, Monstrosities, and Oozes, and the planes of existence and the creatures who inhabit them.",
  History: "Knowledge trade. Recalls information about past events, recorded history, and ancient lore, including historical events, conflicts, and wars, creatures such as Dragons, Giants, and Humanoids, and lost civilizations, kingdoms, and legends.",
  Nature: "Knowledge trade. Recalls information about the natural world, including Primal and Elemental magic (earth, fire, water, air, and lightning), creatures such as Beasts, Elementals, Fey, and Plants, and terrain, weather, seasons, and natural disasters.",
  Occultism: "Knowledge trade. Recalls information about forbidden magic, secret cults, and sinister creatures, including Aberrations, Fiends, and Undead, and the signs that a secret cult is present.",
  Religion: "Knowledge trade. Recalls information about divine magic, relics, auras, and symbols, creatures such as Deities, Celestials, and Angels, and religious rites, prayers, hierarchies, and practices."
};
const INFO_PLACEHOLDER = "Full description coming from the rulebook.";

function infoRow(list, name, full, meta, text) {
  const chosen = character[list].includes(name);
  const row = document.createElement("details");
  row.className = "mrow" + (chosen ? " chosen" : "");
  row.open = Boolean(openSections["i-" + name]);
  row.addEventListener("toggle", () => {
    openSections["i-" + name] = row.open;
  });
  const head = document.createElement("summary");
  const strong = document.createElement("strong");
  strong.textContent = name;
  const tag = document.createElement("span");
  tag.className = "cost";
  tag.textContent = meta;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "learn-btn" + (chosen ? " learned" : "");
  btn.textContent = chosen ? "Picked" : "Pick";
  btn.disabled = character.backgroundId === null || (!chosen && full);
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBgPick(list, name);
  });
  head.append(strong, tag, btn);
  const body = document.createElement("div");
  body.className = "mrow-body";
  const p = document.createElement("p");
  p.textContent = text;
  body.appendChild(p);
  if (chosen || levelOf(list, name) > 0) {
    const [levels, boosts] = masteryMaps(list);
    const level = levelOf(list, name);
    const limit = limitOf(list, name);
    const free = pointsFree(list);
    const info = document.createElement("p");
    info.className = "intro";
    info.textContent = "Mastery: " + LEVEL_NAMES[level] + " (+" + 2 * level + "). Mastery limit: " + LEVEL_NAMES[limit] + ". " + checkText(level, meta);
    const controls = document.createElement("div");
    controls.className = "tabs";
    const raiseLevel = document.createElement("button");
    raiseLevel.type = "button";
    raiseLevel.className = "secondary";
    raiseLevel.textContent = "Raise mastery (1 point)";
    raiseLevel.disabled = !free || !chosen || level >= limit;
    raiseLevel.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      changeMastery(list, name, "level");
    });
    const raiseLimit = document.createElement("button");
    raiseLimit.type = "button";
    raiseLimit.className = "secondary";
    raiseLimit.textContent = "Raise limit (1 point)";
    raiseLimit.disabled = !free || limit >= 5;
    raiseLimit.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      changeMastery(list, name, "limit");
    });
    const lowerLevel = document.createElement("button");
    lowerLevel.type = "button";
    lowerLevel.className = "secondary";
    lowerLevel.textContent = "Lower mastery (refund 1 point)";
    lowerLevel.disabled = !chosen || (levels[name] || 0) <= 1;
    lowerLevel.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      changeMastery(list, name, "down");
    });
    const lowerLimit = document.createElement("button");
    lowerLimit.type = "button";
    lowerLimit.className = "secondary";
    lowerLimit.textContent = "Lower limit (refund 1 point)";
    lowerLimit.disabled = !chosen || !(boosts[name] > 0);
    lowerLimit.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      changeMastery(list, name, "downLimit");
    });
    controls.append(raiseLevel, raiseLimit, lowerLevel, lowerLimit);
    body.append(info, controls);
  }
  row.append(head, body);
  return row;
}

function renderBackgroundPicker() {
  pageEl.appendChild(subhead("Choose a background"));
  const chips = document.createElement("div");
  chips.className = "chip-row";
  const options = [...backgroundPresets, ...character.customBackgrounds];
  options.forEach((b) => {
    const on = character.backgroundId === b.id;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chip" + (on ? " on" : "");
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = b.name;
    btn.addEventListener("click", () => chooseBackground(b));
    chips.appendChild(btn);
  });
  pageEl.appendChild(chips);

  const shown = options.find((b) => b.id === character.backgroundId);
  if (shown) pageEl.appendChild(introLine(shown.summary));

  const controls = document.createElement("div");
  controls.className = "tabs";
  const create = document.createElement("button");
  create.type = "button";
  create.className = "secondary";
  create.textContent = "+ Create a custom background";
  create.addEventListener("click", () => openBackgroundDialog(null));
  controls.appendChild(create);
  const mine = character.customBackgrounds.find((b) => b.id === character.backgroundId);
  if (mine) {
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "secondary";
    edit.textContent = "Edit this background";
    edit.addEventListener("click", () => openBackgroundDialog(mine));
    const del = document.createElement("button");
    del.type = "button";
    del.className = "secondary";
    del.textContent = "Delete this background";
    del.addEventListener("click", () => {
      character.customBackgrounds = character.customBackgrounds.filter((b) => b.id !== mine.id);
      character.backgroundId = null;
      character.bgSkills = [];
      character.bgTrades = [];
      character.skillConv = 0;
      character.tradeConv = 0;
      renderPage();
      updateButtons();
    });
    controls.append(edit, del);
  }
  pageEl.appendChild(controls);

  pageEl.appendChild(introLine("Intelligence " + attrVal("intelligence") + " (from the Attributes page)."));

  const status = introLine("Skill points: " + skillsUsed() + " of " + skillTotal() + ". Trade points: " + tradesUsed() + " of " + tradeTotal() + ". Language points: " + languageTotal() + " (Common is fluent). Mastery cap is Novice, so each skill and trade takes at most 1 point.");
  status.className = "intro field-gap";
  pageEl.appendChild(status);

  pageEl.appendChild(subhead("Skills"));
  const skills = document.createElement("div");
  skills.className = "gear-list";
  skillList.forEach((name) => skills.appendChild(infoRow("bgSkills", name, skillsUsed() >= skillTotal(), skillAttr[name], infoText[name] || INFO_PLACEHOLDER)));
  pageEl.appendChild(skills);

  pageEl.appendChild(subhead("Trades"));
  const trades = document.createElement("div");
  trades.className = "gear-list";
  allTrades().forEach((name) => {
    const custom = character.customTrades.find((t) => t.name === name);
    trades.appendChild(infoRow("bgTrades", name, tradesUsed() >= tradeTotal(), custom ? "Custom trade" : (tradeAttr[name] || "Trade"), infoText[name] || (custom ? custom.summary : INFO_PLACEHOLDER)));
  });
  const tradeControls = document.createElement("div");
  tradeControls.className = "tabs";
  const createTrade = document.createElement("button");
  createTrade.type = "button";
  createTrade.className = "secondary";
  createTrade.textContent = "+ Create a custom trade";
  createTrade.addEventListener("click", () => openTradeDialog());
  tradeControls.appendChild(createTrade);
  character.customTrades.forEach((t) => {
    const del = document.createElement("button");
    del.type = "button";
    del.className = "secondary";
    del.textContent = "Delete " + t.name;
    del.addEventListener("click", () => {
      character.customTrades = character.customTrades.filter((x) => x.id !== t.id);
      character.bgTrades = character.bgTrades.filter((n) => n !== t.name);
      renderPage();
      updateButtons();
    });
    tradeControls.appendChild(del);
  });
  pageEl.append(trades, tradeControls);

  const conv = document.createElement("div");
  conv.className = "tabs";
  const toTrade = document.createElement("button");
  toTrade.type = "button";
  toTrade.className = "secondary";
  toTrade.textContent = "Convert 1 Skill Point to 2 Trade Points";
  toTrade.disabled = skillsUsed() >= skillTotal();
  toTrade.addEventListener("click", () => { character.skillConv += 1; renderPage(); updateButtons(); });
  const toLang = document.createElement("button");
  toLang.type = "button";
  toLang.className = "secondary";
  toLang.textContent = "Convert 1 Trade Point to 2 Language Points";
  toLang.disabled = tradesUsed() >= tradeTotal();
  toLang.addEventListener("click", () => { character.tradeConv += 1; renderPage(); updateButtons(); });
  conv.append(toTrade, toLang);
  if (character.skillConv > 0 || character.tradeConv > 0) {
    const reset = document.createElement("button");
    reset.type = "button";
    reset.className = "secondary";
    reset.textContent = "Reset conversions";
    reset.addEventListener("click", () => { character.skillConv = 0; character.tradeConv = 0; renderPage(); updateButtons(); });
    conv.appendChild(reset);
  }
  pageEl.appendChild(conv);

  const traitLabel = document.createElement("label");
  traitLabel.htmlFor = "bg-trait";
  traitLabel.className = "field-gap";
  traitLabel.textContent = "Background trait (flavor, optional)";
  const traitInput = document.createElement("input");
  traitInput.type = "text";
  traitInput.id = "bg-trait";
  traitInput.maxLength = 120;
  traitInput.placeholder = "A short flavor detail about your past";
  traitInput.autocomplete = "off";
  traitInput.value = character.bgTrait;
  traitInput.addEventListener("input", () => { character.bgTrait = traitInput.value.trim(); });
  pageEl.append(traitLabel, traitInput);
  renderLanguages();
}

function renderPage() {
  const step = steps[current];
  pageEl.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = step.title;
  heading.tabIndex = -1;
  const intro = document.createElement("p");
  intro.className = "intro";
  intro.textContent = step.intro;
  pageEl.append(heading, intro);

  if (current === 0) {
    pageEl.append(...makeField("player-name", "Player name", "Your name", character.playerName, (v) => { character.playerName = v; }, false));
    pageEl.append(...makeField("char-name", "Character name", "For example, Mara Vell", character.name, (v) => { character.name = v; }, true));
    renderClassPicker();
    renderClassPanel();
  } else if (current === 2) {
    renderAncestryPicker();
    renderBackgroundPicker();
  } else if (current === 1) {
    renderAttributes();
  } else if (current === 3) {
    renderStartingEquipment();
    renderGearPicker();
    renderFlavorFields();
  } else if (current === 4) {
    renderReview();
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "placeholder";
    placeholder.textContent = current === lastIndex
      ? "The full character sheet and PDF download will go here."
      : "This page gets built in a later step.";
    pageEl.append(placeholder);
  }
}

function canContinue() {
  if (current === 0) return character.name.length > 0 && character.classId !== null && character.maneuvers.length === maneuverCap();
  if (current === 2) return character.ancestryIds.length > 0 && pointsTotal() === 5 && negativeTotal() <= 2 && minorTotal() <= 1 && backgroundOk();
  return true;
}

function missingNotes() {
  const m = [];
  if (current === 1 && (character.attrMethod === null || ATTR.some((a) => attrBase(a) === null))) m.push("attributes");
  if (current === 0) {
    if (!character.name) m.push("character name");
    if (character.classId === null) m.push("class");
    else if (character.maneuvers.length !== maneuverCap()) m.push("maneuvers (" + character.maneuvers.length + " of " + maneuverCap() + ")");
  }
  if (current === 2) {
    if (character.ancestryIds.length === 0) m.push("ancestry");
    if (pointsTotal() !== 5) m.push("ancestry points (" + pointsTotal() + " of 5)");
    if (negativeTotal() > 2) m.push("too many negative traits");
    if (minorTotal() > 1) m.push("more than one minor trait");
    if (character.backgroundId === null) m.push("background");
    else if (!backgroundOk()) m.push("background points over budget");
  }
  return m;
}

function updateButtons() {
  backBtn.disabled = current === 0;
  nextBtn.textContent = current === lastIndex ? "Finish" : "Next";
  nextBtn.disabled = false;
  const m = missingNotes();
  notesEl.textContent = m.length
    ? "Still to fill in: " + m.join(", ") + ". You can move on and come back to it."
    : "";
}

function render() {
  renderTrack();
  renderPage();
  updateButtons();
}

function go(delta) {
  current = Math.min(lastIndex, Math.max(0, current + delta));
  render();
  pageEl.querySelector("h2").focus();
  window.scrollTo({ top: 0 });
}

backBtn.addEventListener("click", () => go(-1));
nextBtn.addEventListener("click", () => (current === lastIndex ? openSheet() : go(1)));
overlayEl.addEventListener("click", (e) => {
  if (e.target === overlayEl) closeDialog();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !overlayEl.hidden) closeDialog();
});

render();
