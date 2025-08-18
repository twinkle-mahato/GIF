import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react';
import axios from 'axios';



const API_KEY = process.env.REACT_APP_GIPHY_API_KEY;
const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;


const useGif = (tag) => {
const [gif,setGif] = useState('');
const [loading, setLoading] = useState(false);


// Adding async allows us to use await.await pauses the function until the API call finishes.Once finished, response contains the real data.
 async function fetchData(tag) {
  setLoading(true);

//  1st gif store in data
//  builds the API URL → fetches a random GIF → picks the large downsized GIF URL → stores it in state → marks loading as finished.
// ${url}&tag--> `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
// This makes a GET request to random Giphy API

 const {data} = await axios.get(tag ? `${url}&tag=${tag}` : url);
// this is gif source --> data.data is the actual GIF object,.images contains many versions of the GIF in different sizes,.downsized_large is one version with a larger size,.url is the direct link to that GIF.
 const imageSource = data.data.images.downsized_large.url;

//  This stores the GIF URL in your component’s state.Your component will re-render and show the new GIF.
 setGif(imageSource);

// This changes the loading state to false.Usually, loading is true while fetching the GIF, and you set it to false when done.This lets your UI know it can stop showing the loading spinner and display the GIF.
 setLoading(false);
 }

//  useEffect is a React Hook that runs side effects (code that happens outside the normal rendering process, like API calls, subscriptions, or timers).The function inside useEffect will run after the component first renders.
  useEffect(() =>{

// fetchData is likely your function that calls the Giphy API (similar to your earlier code).Passing 'car' means,As soon as the component loads, it will fetch a random GIF with the tag "car".
    fetchData('car');
  },[])

return {gif,loading,fetchData};
}

export default useGif