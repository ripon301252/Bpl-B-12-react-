import React from 'react';
import deleteImg from '../assets/delete.png'


const SelectedCard = ({ player, removedPlayer }) => {
    // console.log(player)
    const {player_img, player_name, playing_role} = player

    const handleRemovePlayer = () => {
        removedPlayer(player)
    }

    return (
        <div className='max-w-[1200px] mx-auto'>
            <div className='border-2 border-b-gray-300 rounded-md flex justify-between items-center p-3 mb-5 mt-5'>
                <div className='flex items-center gap-5'>
                    <div><img className='w-28  rounded-md' src={player_img} alt={player_img} /></div>
                    <div>
                        <h3 className='text-base font-bold'>{player_name}</h3>
                        <p className='text-xs'>{playing_role}</p>
                    </div>
                </div>
                <div>
                    <img onClick={handleRemovePlayer} className='cursor-pointer' src={deleteImg} alt={deleteImg} />
                </div>
            </div>

        </div>
    )

};

export default SelectedCard;