import React, { use } from 'react';
import PlayersCard from './PlayersCard';

const AvailablePlayers = ({playersPromise, coin, setCoin, hirePlayer, setHirePlayer}) => {
    // console.log(playersPromise)
    const players = use(playersPromise)
    // console.log(players)
    return (
        <div className='max-w-[1200px] mx-auto text-black'>
            {/* <h1>players : {players.length}</h1> */}
            <div className='grid md:grid-cols-3 grid-cols-1 gap-5 mt-10'>
                {
                    players.map((player) => <PlayersCard key={player.player_id} setHirePlayer = {setHirePlayer} hirePlayer = {hirePlayer} coin = {coin} setCoin = {setCoin}  player = {player}></PlayersCard>)
                }
            </div>
        </div>
    );
};

export default AvailablePlayers;