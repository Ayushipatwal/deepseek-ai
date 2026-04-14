// import React from 'react';
// import Sidebar from './sidebar';
// import Prompt from './prompt';

// const Home = () => {
//   return (
//     <div className='flex h-screen  text-white'>

// {/* SIDEBAR */}


// <div className="w-64 bg-[#232327]"><Sidebar/></div>



// {/* PROMPT CODE */}
// <div className='flex-1 flex flex-col w-full'>
// <div className='flex-1 flex items-center justify-center px-6'>
//     <Prompt/>
//      </div>


//     </div>
//     </div>
//   )
// }

// export default Home
import React from 'react';
import Sidebar from './sidebar';
import Prompt from './prompt';

const Home = () => {
  return (
    <div className='flex h-screen bg-black text-white'>

      {/* SIDEBAR */}
      <div className="w-64 bg-[#232327]">
        <Sidebar/>
      </div>

      {/* PROMPT CODE */}
      <div className='flex-1 flex flex-col w-full'>
        <div className='flex-1 flex items-center justify-center px-6'>
          <Prompt/>
        </div>
      </div>

    </div>
  )
}

export default Home;