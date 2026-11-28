import { useState } from 'react';
import { GamePage, JoinGamePage, WelcomePage, CreateGamePage} from './pages'
import type { JoinedPlayer } from './types';
import type { RoundInfo } from './types';



function App() {
  const [currentPage, setCurrentPage] = useState("main page");
  const [gameCreated, setGameCreated] = useState(false);

  const [joinedGame, setJoinedGame] = useState(false);
  const [roomCode, setRoomCode] = useState(""); 

  const [playerName, setPlayerName] = useState("");

  const [player, setPlayer] = useState<JoinedPlayer | null>(null);

  const [roundInfo, setRoundInfo] = useState<RoundInfo>({
        roundState: 0,
        roundCount: 5,
        timeRemaining: 0,
  });

  if(currentPage == "main page"){
    return ( <>
      <div className="w-full border-b-2 border-mind-blue 
      px-3 py-3 sm:px-6 sm:py-2 bg-mind-mint">
        <nav className="flex w-full flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-4">
          <a href="/" className="font-bold">MindMatch</a>

          <div className='flex flex-row flex-wrap justify-between gap-x-4 gap-y-2'>
              <button onClick={() => setCurrentPage("play")}>
                Play
              </button>
          </div>
      </nav>
      </div>
      <div className='bg-mind-cream min-h-screen flex flex-col gap-15 items-center'>
        <h1 className='text-mind-blue font-bold text-center text-5xl pt-10'>
            Great friends think alike!
        </h1>

        <h3 className='text-3xl text-center'>
          MindMatch with your friends
          <br/>
          Prove your mental connection!
        </h3>

        <button className='px-10 py-4 bg-mind-blue text-white text-6xl rounded-3xl w-2xl hover:bg-mind-sky hover:text-black hover:scale-105'
        onClick={() => setCurrentPage("play")}
        >
          Play Now!
        </button>

        <div className='w-4/6 border-b-2'>
        </div>

        <h2 className='text-center mb-5 text-2xl'>
          Create your room
          <br/>
          Choose your five questions for this session.
          <br/>
          Wait for others to join using the room code.
          <br/>
          Start the game by using the next phase button as an owner.
          <br/>
          Answer the questions the same as other players to gain points.
        </h2>

        <div className='text-2xl bg-mind-mint text-center rounded-2xl'>
          This project was made during hackclub's terra. 
          <br/>
          Made as an learning project for both backend ASP.Net and frontend React.
          <br/>
          Expect bugs and glitches, have fun
          <br/>
          - lukasprogram
        </div>


        <a href='https://github.com/MejPok/MindMatch'>Github link</a>
      </div>
      </>
    );
  }


  if(joinedGame && player) {
    return (
      <div className="min-h-screen bg-mind-cream text-mind-blue flex items-center justify-center">
          <GamePage
            player={player}
            setPlayer={setPlayer}

            roundInfo={roundInfo}
            setRoundInfo={setRoundInfo}
          />
      </div> 
    )
  } else if(currentPage == "welcome" || currentPage == "play"){
    return (
      <div className="min-h-screen bg-mind-cream text-mind-blue flex items-center justify-center">
        <WelcomePage state={currentPage} setCurrentPage={setCurrentPage}/>
      </div>
    )

  } else if(currentPage == "create" ) {

    return (
      <div className="min-h-screen bg-mind-cream text-mind-blue flex items-center justify-center">
          <CreateGamePage  
            gameCreated={gameCreated} 
            setGameCreated={setGameCreated}

            playerName={playerName}
            setPlayerName={setPlayerName}

            onJoined={setPlayer}

            joinedGame={joinedGame}
            setJoinedGame={setJoinedGame}

            
          />
      </div> 
    );

  } else if(currentPage == "join" ) {

    return (
      <div className="min-h-screen bg-mind-cream text-mind-blue flex items-center justify-center">
          <JoinGamePage
            playerName={playerName}
            setPlayerName={setPlayerName}
            roomCode={roomCode}
            setRoomCode={setRoomCode}
            joinedGame={joinedGame}
            setJoinedGame={setJoinedGame}
            onJoined={setPlayer}
          />
      </div> 
    );

  }
}
export default App
