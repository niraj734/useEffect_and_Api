import { useState } from 'react'

import './App.css'
import { useEffect } from 'react'

function App() {
  const[data,setData]=useState([])
  const[loading,setLoading]=useState(true)
  const[error,setError]=useState(null)
  useEffect(()=>{ 
    const fetchData=async()=>{
      try{
        const response=await fetch("https://api.restful-api.dev/objects")
        const result=await response.json()
        setData(result)
      }
      // eslint-disable-next-line no-unused-vars
      catch(err){
            setError("error fetching api")
      }
      finally{
        setLoading(false)
      }
      
    }
    fetchData()
  },[])
      if(loading)return <h2>LOADING..</h2>
      if(error)return <h2>{error}</h2>
  return (
    <>
     
      {
        data.map((user)=>{
          return(
            <div> 
              <p key={user.id}>THE USER NAME:{user.name}</p>
              <p key={user.id}>THE USER EMAIL:{user.data.color}</p>
              <p key={user.id}>THE USER CITY:{user.data.capacity}</p>
            </div>
          )
        })
      }
     
    </>
  )
}

export default App
