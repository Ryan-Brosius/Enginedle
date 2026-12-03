/* ==========================================================================
   Enginedle game data. Facts only, compiled by hand. See DATA-NOTES.md.
   engine: engine at the game's first public release (early access counts)
   family: used for the yellow "same family" match
   year:   first public release (early access counts)
   team:   team size at release: Solo | Indie | AA | AAA
   price:  current model: Paid | Free-to-play | Free
   ========================================================================== */
const GAMES = [
    // ----- Unity -----
    { name: 'Hollow Knight', engine: 'Unity', family: 'Unity', year: 2017, genre: ['Metroidvania', 'Action'], view: '2D', country: 'Australia', team: 'Indie', price: 'Paid' },
    { name: 'Hollow Knight: Silksong', engine: 'Unity', family: 'Unity', year: 2025, genre: ['Metroidvania', 'Action'], view: '2D', country: 'Australia', team: 'Indie', price: 'Paid' },
    { name: 'Cuphead', engine: 'Unity', family: 'Unity', year: 2017, genre: ['Run and Gun', 'Action'], view: '2D', country: 'Canada', team: 'Indie', price: 'Paid' },
    { name: 'Among Us', engine: 'Unity', family: 'Unity', year: 2018, genre: ['Party', 'Social Deduction'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Cities: Skylines', engine: 'Unity', family: 'Unity', year: 2015, genre: ['Simulation', 'City Builder'], view: '3D', country: 'Finland', team: 'AA', price: 'Paid' },
    { name: 'Ori and the Blind Forest', engine: 'Unity', family: 'Unity', year: 2015, genre: ['Metroidvania', 'Platformer'], view: '2D', country: 'Austria', team: 'Indie', price: 'Paid' },
    { name: 'Subnautica', engine: 'Unity', family: 'Unity', year: 2014, genre: ['Survival', 'Exploration'], view: '3D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'RimWorld', engine: 'Unity', family: 'Unity', year: 2013, genre: ['Simulation', 'Colony Sim'], view: '2D', country: 'Canada', team: 'Indie', price: 'Paid' },
    { name: 'Fall Guys', engine: 'Unity', family: 'Unity', year: 2020, genre: ['Party', 'Battle Royale'], view: '3D', country: 'UK', team: 'AA', price: 'Free-to-play' },
    { name: 'Genshin Impact', engine: 'Unity', family: 'Unity', year: 2020, genre: ['Action RPG', 'Open World'], view: '3D', country: 'China', team: 'AAA', price: 'Free-to-play' },
    { name: 'Pokémon GO', engine: 'Unity', family: 'Unity', year: 2016, genre: ['AR', 'Collecting'], view: '3D', country: 'USA', team: 'AA', price: 'Free-to-play' },
    { name: 'Valheim', engine: 'Unity', family: 'Unity', year: 2021, genre: ['Survival', 'Sandbox'], view: '3D', country: 'Sweden', team: 'Indie', price: 'Paid' },
    { name: 'Beat Saber', engine: 'Unity', family: 'Unity', year: 2018, genre: ['Rhythm', 'VR'], view: '3D', country: 'Czechia', team: 'Indie', price: 'Paid' },
    { name: 'Untitled Goose Game', engine: 'Unity', family: 'Unity', year: 2019, genre: ['Puzzle', 'Stealth'], view: '3D', country: 'Australia', team: 'Indie', price: 'Paid' },
    { name: 'Outer Wilds', engine: 'Unity', family: 'Unity', year: 2019, genre: ['Exploration', 'Puzzle'], view: '3D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Inscryption', engine: 'Unity', family: 'Unity', year: 2021, genre: ['Card Game', 'Horror'], view: '3D', country: 'Canada', team: 'Solo', price: 'Paid' },
    { name: 'Lethal Company', engine: 'Unity', family: 'Unity', year: 2023, genre: ['Horror', 'Co-op'], view: '3D', country: 'USA', team: 'Solo', price: 'Paid' },
    { name: 'Phasmophobia', engine: 'Unity', family: 'Unity', year: 2020, genre: ['Horror', 'Co-op'], view: '3D', country: 'UK', team: 'Indie', price: 'Paid' },
    { name: 'Cult of the Lamb', engine: 'Unity', family: 'Unity', year: 2022, genre: ['Roguelike', 'Management'], view: '2.5D', country: 'Australia', team: 'Indie', price: 'Paid' },
    { name: 'Rust', engine: 'Unity', family: 'Unity', year: 2013, genre: ['Survival', 'Multiplayer'], view: '3D', country: 'UK', team: 'Indie', price: 'Paid' },
    { name: 'Kerbal Space Program', engine: 'Unity', family: 'Unity', year: 2011, genre: ['Simulation', 'Space'], view: '3D', country: 'Mexico', team: 'Indie', price: 'Paid' },
    { name: 'Risk of Rain 2', engine: 'Unity', family: 'Unity', year: 2019, genre: ['Roguelike', 'Shooter'], view: '3D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Hearthstone', engine: 'Unity', family: 'Unity', year: 2014, genre: ['Card Game'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Escape from Tarkov', engine: 'Unity', family: 'Unity', year: 2017, genre: ['Shooter', 'Survival'], view: '3D', country: 'Russia', team: 'AA', price: 'Paid' },
    { name: 'Firewatch', engine: 'Unity', family: 'Unity', year: 2016, genre: ['Adventure', 'Walking Sim'], view: '3D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Superhot', engine: 'Unity', family: 'Unity', year: 2016, genre: ['Shooter', 'Puzzle'], view: '3D', country: 'Poland', team: 'Indie', price: 'Paid' },
    { name: 'Monument Valley', engine: 'Unity', family: 'Unity', year: 2014, genre: ['Puzzle'], view: '3D', country: 'UK', team: 'Indie', price: 'Paid' },
    { name: 'Dave the Diver', engine: 'Unity', family: 'Unity', year: 2023, genre: ['Adventure', 'Management'], view: '2.5D', country: 'South Korea', team: 'AA', price: 'Paid' },

    // ----- Unreal -----
    { name: 'Fortnite', engine: 'Unreal 4', family: 'Unreal', year: 2017, genre: ['Battle Royale', 'Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Rocket League', engine: 'Unreal 3', family: 'Unreal', year: 2015, genre: ['Sports', 'Vehicular'], view: '3D', country: 'USA', team: 'AA', price: 'Free-to-play' },
    { name: 'Borderlands 2', engine: 'Unreal 3', family: 'Unreal', year: 2012, genre: ['Looter Shooter', 'Action RPG'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Hogwarts Legacy', engine: 'Unreal 4', family: 'Unreal', year: 2023, genre: ['Action RPG', 'Open World'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Final Fantasy VII Remake', engine: 'Unreal 4', family: 'Unreal', year: 2020, genre: ['Action RPG'], view: '3D', country: 'Japan', team: 'AAA', price: 'Paid' },
    { name: 'Sea of Thieves', engine: 'Unreal 4', family: 'Unreal', year: 2018, genre: ['Adventure', 'Multiplayer'], view: '3D', country: 'UK', team: 'AAA', price: 'Paid' },
    { name: 'Satisfactory', engine: 'Unreal 4', family: 'Unreal', year: 2019, genre: ['Factory', 'Simulation'], view: '3D', country: 'Sweden', team: 'AA', price: 'Paid' },
    { name: 'Dead by Daylight', engine: 'Unreal 4', family: 'Unreal', year: 2016, genre: ['Horror', 'Multiplayer'], view: '3D', country: 'Canada', team: 'AA', price: 'Paid' },
    { name: 'Stray', engine: 'Unreal 4', family: 'Unreal', year: 2022, genre: ['Adventure'], view: '3D', country: 'France', team: 'Indie', price: 'Paid' },
    { name: 'Kingdom Hearts III', engine: 'Unreal 4', family: 'Unreal', year: 2019, genre: ['Action RPG'], view: '3D', country: 'Japan', team: 'AAA', price: 'Paid' },
    { name: 'Gears of War', engine: 'Unreal 3', family: 'Unreal', year: 2006, genre: ['Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'BioShock', engine: 'Unreal 2.5', family: 'Unreal', year: 2007, genre: ['Shooter', 'Horror'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Mass Effect', engine: 'Unreal 3', family: 'Unreal', year: 2007, genre: ['Action RPG'], view: '3D', country: 'Canada', team: 'AAA', price: 'Paid' },
    { name: 'Batman: Arkham Asylum', engine: 'Unreal 3', family: 'Unreal', year: 2009, genre: ['Action', 'Stealth'], view: '3D', country: 'UK', team: 'AAA', price: 'Paid' },
    { name: 'Valorant', engine: 'Unreal 4', family: 'Unreal', year: 2020, genre: ['Shooter', 'Tactical'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'PUBG: Battlegrounds', engine: 'Unreal 4', family: 'Unreal', year: 2017, genre: ['Battle Royale', 'Shooter'], view: '3D', country: 'South Korea', team: 'AA', price: 'Free-to-play' },
    { name: 'Black Myth: Wukong', engine: 'Unreal 5', family: 'Unreal', year: 2024, genre: ['Action RPG', 'Soulslike'], view: '3D', country: 'China', team: 'AAA', price: 'Paid' },
    { name: 'Lies of P', engine: 'Unreal 4', family: 'Unreal', year: 2023, genre: ['Action RPG', 'Soulslike'], view: '3D', country: 'South Korea', team: 'AA', price: 'Paid' },
    { name: 'Clair Obscur: Expedition 33', engine: 'Unreal 5', family: 'Unreal', year: 2025, genre: ['RPG', 'Turn-based'], view: '3D', country: 'France', team: 'AA', price: 'Paid' },
    { name: "Hellblade: Senua's Sacrifice", engine: 'Unreal 4', family: 'Unreal', year: 2017, genre: ['Action', 'Horror'], view: '3D', country: 'UK', team: 'AA', price: 'Paid' },

    // ----- Godot -----
    { name: 'Brotato', engine: 'Godot', family: 'Godot', year: 2022, genre: ['Roguelike', 'Shooter'], view: '2D', country: 'France', team: 'Solo', price: 'Paid' },
    { name: 'Dome Keeper', engine: 'Godot', family: 'Godot', year: 2022, genre: ['Roguelike', 'Mining'], view: '2D', country: 'Germany', team: 'Indie', price: 'Paid' },
    { name: 'Cassette Beasts', engine: 'Godot', family: 'Godot', year: 2023, genre: ['RPG', 'Collecting'], view: '2.5D', country: 'UK', team: 'Indie', price: 'Paid' },
    { name: 'Buckshot Roulette', engine: 'Godot', family: 'Godot', year: 2023, genre: ['Horror', 'Tabletop'], view: '3D', country: 'Estonia', team: 'Solo', price: 'Paid' },
    { name: 'Cruelty Squad', engine: 'Godot', family: 'Godot', year: 2021, genre: ['Shooter', 'Immersive Sim'], view: '3D', country: 'Finland', team: 'Solo', price: 'Paid' },

    // ----- GameMaker -----
    { name: 'Undertale', engine: 'GameMaker', family: 'GameMaker', year: 2015, genre: ['RPG'], view: '2D', country: 'USA', team: 'Solo', price: 'Paid' },
    { name: 'Deltarune', engine: 'GameMaker', family: 'GameMaker', year: 2018, genre: ['RPG'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Hotline Miami', engine: 'GameMaker', family: 'GameMaker', year: 2012, genre: ['Action', 'Shooter'], view: '2D', country: 'Sweden', team: 'Indie', price: 'Paid' },
    { name: 'Hyper Light Drifter', engine: 'GameMaker', family: 'GameMaker', year: 2016, genre: ['Action', 'Adventure'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Nuclear Throne', engine: 'GameMaker', family: 'GameMaker', year: 2013, genre: ['Roguelike', 'Shooter'], view: '2D', country: 'Netherlands', team: 'Indie', price: 'Paid' },
    { name: 'Spelunky (2008)', engine: 'GameMaker', family: 'GameMaker', year: 2008, genre: ['Roguelike', 'Platformer'], view: '2D', country: 'USA', team: 'Solo', price: 'Free' },
    { name: 'Risk of Rain', engine: 'GameMaker', family: 'GameMaker', year: 2013, genre: ['Roguelike', 'Platformer'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' },

    // ----- Source -----
    { name: 'Half-Life 2', engine: 'Source', family: 'Source', year: 2004, genre: ['Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Portal 2', engine: 'Source', family: 'Source', year: 2011, genre: ['Puzzle'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Titanfall 2', engine: 'Source', family: 'Source', year: 2016, genre: ['Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Apex Legends', engine: 'Source', family: 'Source', year: 2019, genre: ['Battle Royale', 'Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Dota 2', engine: 'Source', family: 'Source', year: 2013, genre: ['MOBA'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Counter-Strike 2', engine: 'Source 2', family: 'Source', year: 2023, genre: ['Shooter', 'Tactical'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Half-Life: Alyx', engine: 'Source 2', family: 'Source', year: 2020, genre: ['Shooter', 'VR'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },

    // ----- XNA / FNA -----
    { name: 'Terraria', engine: 'XNA', family: 'XNA', year: 2011, genre: ['Sandbox', 'Action'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Stardew Valley', engine: 'XNA', family: 'XNA', year: 2016, genre: ['Farming', 'RPG'], view: '2D', country: 'USA', team: 'Solo', price: 'Paid' },
    { name: 'Celeste', engine: 'XNA', family: 'XNA', year: 2018, genre: ['Platformer'], view: '2D', country: 'Canada', team: 'Indie', price: 'Paid' },

    // ----- Studio engines & others -----
    { name: 'Minecraft', engine: 'Custom (Java)', family: 'Custom', year: 2009, genre: ['Sandbox', 'Survival'], view: '3D', country: 'Sweden', team: 'Solo', price: 'Paid' },
    { name: 'Factorio', engine: 'Custom (C++)', family: 'Custom', year: 2016, genre: ['Factory', 'Simulation'], view: '2D', country: 'Czechia', team: 'Indie', price: 'Paid' },
    { name: 'Doom (1993)', engine: 'id Tech 1', family: 'id Tech', year: 1993, genre: ['Shooter'], view: '2.5D', country: 'USA', team: 'Indie', price: 'Paid' },
    { name: 'Doom (2016)', engine: 'id Tech 6', family: 'id Tech', year: 2016, genre: ['Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: 'Elden Ring', engine: 'FromSoftware in-house', family: 'In-house', year: 2022, genre: ['Action RPG', 'Soulslike', 'Open World'], view: '3D', country: 'Japan', team: 'AAA', price: 'Paid' },
    { name: 'The Witcher 3', engine: 'REDengine 3', family: 'REDengine', year: 2015, genre: ['Action RPG', 'Open World'], view: '3D', country: 'Poland', team: 'AAA', price: 'Paid' },
    { name: 'Cyberpunk 2077', engine: 'REDengine 4', family: 'REDengine', year: 2020, genre: ['Action RPG', 'Open World'], view: '3D', country: 'Poland', team: 'AAA', price: 'Paid' },
    { name: 'Grand Theft Auto V', engine: 'RAGE', family: 'RAGE', year: 2013, genre: ['Action', 'Open World'], view: '3D', country: 'UK', team: 'AAA', price: 'Paid' },
    { name: 'Red Dead Redemption 2', engine: 'RAGE', family: 'RAGE', year: 2018, genre: ['Action', 'Open World'], view: '3D', country: 'USA', team: 'AAA', price: 'Paid' },
    { name: "Baldur's Gate 3", engine: 'Divinity Engine', family: 'In-house', year: 2020, genre: ['RPG', 'Turn-based'], view: '3D', country: 'Belgium', team: 'AAA', price: 'Paid' },
    { name: 'Overwatch', engine: 'Blizzard in-house', family: 'In-house', year: 2016, genre: ['Shooter', 'Hero Shooter'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'League of Legends', engine: 'Riot in-house', family: 'In-house', year: 2009, genre: ['MOBA'], view: '3D', country: 'USA', team: 'AAA', price: 'Free-to-play' },
    { name: 'Balatro', engine: 'LÖVE', family: 'LÖVE', year: 2024, genre: ['Roguelike', 'Card Game'], view: '2D', country: 'Canada', team: 'Solo', price: 'Paid' },
    { name: 'Slay the Spire', engine: 'libGDX', family: 'libGDX', year: 2017, genre: ['Roguelike', 'Card Game'], view: '2D', country: 'USA', team: 'Indie', price: 'Paid' }
];
