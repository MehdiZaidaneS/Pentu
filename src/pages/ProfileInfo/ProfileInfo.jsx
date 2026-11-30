import React, { useEffect } from 'react'
import "./ProfileInfo.css"

function ProfileInfo({career}) {

  return (
    <>
    {   career &&
        <div className='profile-info-container'>
            <h4>Mehdi Zaidane</h4>
            <h5>{career}</h5>   
        </div>
    }
    </>
    
  )
}

export default ProfileInfo