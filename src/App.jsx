
import { Suspense, useState } from 'react'
import './App.css'
import AvailablePlayers from './Components/AvailablePlayers'
import Banner from './Components/Banner'
import Navbar from './Components/Navbar'

import SelectedPlayers from './Components/SelectedPlayers'
import Footer from './Components/Footer'

const playersPromise = fetch('../players.json').then(res => res.json())

function App() {
  const [toggle, setToggle] = useState(true)
  const [coin, setCoin] = useState(6000000)
  const [hirePlayer, setHirePlayer] = useState([])

  const removedPlayer = (p) => {
    // console.log(p)
    const filterData = hirePlayer.filter(ply => ply.player_id !== p.player_id)
    setHirePlayer(filterData)
    setCoin(coin + parseInt(p.player_hiring_price.split('$').join('').split(',').join('')))
  }

  const handleToggle = () => {
    setToggle(true)
  }



  return (
    <>
      <Navbar coin={coin}></Navbar>
      <Banner coin={coin} setCoin={setCoin}></Banner>
      <div className='max-w-[1200px] mx-auto md:mt-10 mt-5'>
        <div className='flex justify-between items-center md:flex-row flex-col'>
          <h1 className='text-2xl font-bold md:mb-0 mb-5'>{toggle === true ? 'Available Players' : `Selected Players (${hirePlayer.length}/6)`}</h1>
          <div>
            <button onClick={() => setToggle(true)} className={`py-1 px-2 text-black border-1 border-gray-300  rounded-l-md cursor-pointer ${toggle === true ? 'bg-lime-400' : ''}`}>Available</button>

            <button onClick={() => setToggle(false)} className={`py-1 px-2 text-black border-1 border-gray-300  rounded-r-md cursor-pointer ${toggle === false ? 'bg-lime-400' : ''}`}>Selected <span>({hirePlayer.length})</span></button>
          </div>

        </div>
      </div>

      {
        toggle === true
          ? <Suspense fallback={<div className='flex justify-center items-center'><span className="loading loading-infinity loading-xl"></span></div>}>
            <AvailablePlayers setHirePlayer={setHirePlayer} hirePlayer={hirePlayer} coin={coin} setCoin={setCoin} playersPromise={playersPromise} ></AvailablePlayers>
          </Suspense>
          : <SelectedPlayers handleToggle={handleToggle} removedPlayer={removedPlayer} hirePlayer={hirePlayer}></SelectedPlayers>
      }



    <Footer></Footer>
    </>
  )
}

export default App
