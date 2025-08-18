import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';
import useGif from '../hooks/useGif';
import Spinner from './Spinner'




const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;


const Tag = () => {

// const [gif,setGif] = useState('');
// const [loading, setLoading] = useState(false);

const[tag,setTag] = useState("car");

// Adding async allows us to use await.await pauses the function until the API call finishes.Once finished, response contains the real data.
//  async function  fetchData( ) {
//   setLoading(true);
//  const url=`https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
// //  1st gif store in data
//  const {data} = await axios.get(url);
// // this is gif source 
//  const imageSource = data.data.images.downsized_large.url;
//  setGif(imageSource);
//  setLoading(false);
//  }

  // useEffect(() =>{
  //   fetchData();
  // },[])


const {gif,loading,fetchData} = useGif(tag);


  return (
    <div className='w-1/2  bg-blue-500 rounded-lg border border-black flex flex-col items-center gap-y-5 mt-[15px]'>

   <h1 className='text-2xl mt-[15px] underline uppercase font-bold'> Random {tag} Gif</h1>

   {/* if loading is true then show spinner otherwise show the GIF */}
   {
    loading ? (<Spinner/>) : ( <img src={gif} width="450"/>)
   }

   <input
      className='w-10/12 text-lg py-2 rounded-lg mb-[3px] text-center'
      onChange={(event)=>{
        setTag(event.target.value);
      }}
      // paas the gif tag as a value of event when generate button is clicked and setTag that gif value
      value={tag}
      />
      
 {/* when button is clicked fetchData(tag) passes the current tag value to your function.*/}
   <button onClick={() => 
   fetchData(tag)
  }
   className='w-10/12 bg-yellow-500 text-lg py-2 rounded-lg mb-[20px]'>
    Generate
    </button>


    </div>
  )
}

export default Tag
