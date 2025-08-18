import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import useGif from '../hooks/useGif';
import Spinner from './Spinner';



const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


const Random = () => {

// const [gif,setGif] = useState('');
// const [loading, setLoading] = useState('false');

// // Adding async allows us to use await.await pauses the function until the API call finishes.Once finished, response contains the real data.
//  async function  fetchData( ) {
//   setLoading(true);
//  const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
// //  1st gif store in data
//  const {data} = await axios.get(url);
// // this is gif source 
//  const imageSource = data.data.images.downsized_large.url;
//  setGif(imageSource);
//  setLoading(false);
//  }

//   useEffect(() =>{
//     fetchData();
//   },[])

const {gif,loading,fetchData} = useGif();


  return (
    <div className='w-1/2  bg-green-500 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px]'>

   <h1 className='text-2xl mt-[15px] underline uppercase font-bold'> A Random Gif</h1>

   {/* if loading is true then show spinner otherwise show the GIF */}
   {
    loading ? (<Spinner/>) : ( <img src={gif} width="450"/>)
   }
  

   <button onClick={() =>
    fetchData( )
   }
   className='w-10/12 bg-yellow-500 text-lg py-2 rounded-lg mb-[20px]'>
    Generate
    </button>


    </div>
  )
}

export default Random