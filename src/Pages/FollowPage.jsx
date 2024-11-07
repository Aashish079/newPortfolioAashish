import { Box } from '@chakra-ui/react'
import React from 'react'
import Follow from '../components/Follow'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { withPageTransition } from '../context/TransitionContext'

const FollowPage = () => {
  return (
    <Box>
        <Navbar/>
        <Follow/>
        <Footer/>
    </Box>
  )
}

export default withPageTransition(FollowPage);