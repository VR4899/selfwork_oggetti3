let bowling = {
    'players': [
        {'name': 'Livio', 'scores': []},
        {'name': 'Paola', 'scores': []},
        {'name': 'Filippo', 'scores': []},
        {'name': 'Giuseppe', 'scores': []}
    ],
    punteggio_giocatore: function () {
        this.players.forEach(player => {
            for (let i = 1; i <= 10; i++) {
               player.scores.push(Math.floor(Math.random()*(10 - 1 +1) + 1))
                
            }
            console.log(player.scores);
            
        })
    },
    
    new_players: function(name) {
        let new_players = {name : name, scores: []}
        for (let i = 1; i <=10 ; i++) {
               new_players.scores.push(Math.floor(Math.random()*(10 - 1 +1) + 1))

            
        }
        this.players.push(new_players)
        console.log(new_players.scores);
 
        
    },

    punteggio_finale: function () {
        this.players.forEach(player => {
        let totale = player.scores.reduce((acc, num)=> acc + num)
        player.tot = totale


        })

        this.players.sort((a, b)=> b.tot - a.tot)

    },
     classifica: function () {
        console.log(`La classifica e come segue:`);
        this.players.forEach(player => {
            console.log(`${player.name} con ${player.scores}`);
            

        }

        )
        
        
    },

    vincitore: function(){
        let vincitore = this.players[0]
        console.log(`Il campione è ${vincitore.name} con il punteggio di ${vincitore.tot} `);

        
    }
   
        
    }
        
    

bowling.punteggio_giocatore()

bowling.new_players(`Vincenzo`)

bowling.punteggio_finale()

bowling.classifica()

bowling.vincitore()


