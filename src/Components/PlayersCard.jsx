import React, { useState } from 'react';
import userImg from '../assets/user 1.png'

const PlayersCard = ({ player, coin, setCoin, hirePlayer, setHirePlayer }) => {
    const { player_img, player_name, country_flag,player_country, playing_role, player_rating, player_hiring_price } = player
    // console.log(hirePlayer)

    const [isSelected, setIsSelected] = useState(false)

    return (
        <div>
            <div className="card bg-base-100 w-96 shadow-sm">
                <figure className="px-5 pt-5">
                    <img
                        src={player_img}
                        alt={player_img}
                        className="rounded-xl w-[330px] h-[210px]" />
                </figure>
                <div className="card-body  ">
                    <h2 className="card-title"><img src={userImg} alt={userImg} /> {player_name}</h2>
                    <div className='flex justify-between items-center'>
                        <div className='flex items-center gap-2'>
                            <div><img className='w-8' src={country_flag} alt={country_flag} /></div>
                            <p>{player_country}</p>
                        </div>
                        <div><p>{playing_role}</p> </div>
                    </div>
                    <div><p>Rating : {player_rating}</p></div>

                    <div className="card-actions items-center justify-between">
                        <div><p>Price : {player_hiring_price}</p></div>

                        <button disabled = {isSelected  === true} onClick={() => {

                            if(coin < parseInt(player_hiring_price.split('$').join('').split(',').join(''))){
                                alert ('Not enough Coin')
                                return
                            }

                            if(hirePlayer.length === 6){
                                alert('6 players already selected')
                                return
                            }

                            setCoin(coin - parseInt(player_hiring_price.split('$').join('').split(',').join('')))
                            setIsSelected(true)

                            setHirePlayer([...hirePlayer, player]) 

                            alert('Hire This Player')
                        }} 

                        className="btn rounded-4xl">
                        {isSelected === true ? 'Selected' : 'Choose Player'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlayersCard;