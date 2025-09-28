import React from 'react';
import SelectedCard from './SelectedCard';


const SelectedPlayers = ({ hirePlayer, removedPlayer, handleToggle }) => {
    // console.log(hirePlayer)

    return (
        <div className='max-w-[1200px] mx-auto'>

            {
                hirePlayer.map((player) => <SelectedCard key={player.player_id} removedPlayer={removedPlayer} player={player}></SelectedCard>)
            }

            <div>
                <div className='md:text-left text-center'>
                    <button onClick={handleToggle} className='btn mt-5'>Add More Player</button>
                </div>
            </div>
        </div>
    );
};

export default SelectedPlayers;