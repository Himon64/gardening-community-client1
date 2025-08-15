import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './layout/MainLayout.jsx';
import Home from './pages/Home.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import Signup from './pages/Signup.jsx';
import Signin from './pages/Signin.jsx';
import { Toaster } from 'react-hot-toast';
import ExploreGardeners from './pages/ExploreGardeners.jsx';
import BrowseTips from './pages/BrowseTips.jsx';
import ShareGardenTip from './pages/ShareGardenTip.jsx';
import MyTips from './pages/MyTips.jsx';
import PrivetRoute from './PrivetRoute/PrivetRoute.jsx';
import Loading from './pages/Loading.jsx';
import GardenerDetails from './pages/GardenerDetails.jsx';
import GardenDesign from './pages/GardenDesign.jsx';
import UpdateGardener from './pages/UpdateGardener.jsx';
import GardenersProfile from './pages/GardenersProfile.jsx';
import ProfileDetails from './pages/ProfileDetails.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import BenefitsCommunity from './pages/BenefitsCommunity.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    Component:MainLayout,
    children:[
      {
        index:true,
        loader:()=> fetch('https://gardening-community-server-chi.vercel.app/gardeners'),
        hydrateFallbackElement:<Loading></Loading>,
        Component:Home,
      },
      {
        path:'/signup',
        Component:Signup
      },
      {
        path:'/signin',
        Component:Signin
      },
      {
        path:'/explore',
         loader:()=>fetch('https://gardening-community-server-chi.vercel.app/gardeners-both'),
        hydrateFallbackElement:<Loading></Loading>,
        Component:ExploreGardeners
      },
      {
        path:'/browser',
        loader:() => fetch('https://gardening-community-server-chi.vercel.app/gardener'),
        hydrateFallbackElement:<Loading></Loading>,
        Component:BrowseTips
      },
      {
        path:'/gardenTip',
        element:<PrivetRoute>
          <ShareGardenTip></ShareGardenTip>
        </PrivetRoute>
        // Component:ShareGardenTip
      },
      {
        path:'/myTips',
        loader:() => fetch('https://gardening-community-server-chi.vercel.app/gardener-both'),
        hydrateFallbackElement:<Loading></Loading>,
        element:<PrivetRoute>
          <MyTips></MyTips>
        </PrivetRoute>
      },
      {
        path:'/gardenDetails/:id',
        loader:({params})=>fetch(`https://gardening-community-server-chi.vercel.app/gardener/${params.id}`),
        hydrateFallbackElement:<Loading></Loading>,
        element:<PrivetRoute>
          <GardenerDetails></GardenerDetails>
        </PrivetRoute>
      },
      {
        path:'/gardenDesign',
        Component:GardenDesign
      },
      {
        path:'/updateGardener/:id',
        loader:({params})=> fetch(`https://gardening-community-server-chi.vercel.app/gardener-both/${params.id}`),
        hydrateFallbackElement:<Loading></Loading>,
        element:<PrivetRoute>
          <UpdateGardener></UpdateGardener>
        </PrivetRoute>
      },
      {
        path:'/gardenersProfile',
        loader:()=> fetch('https://gardening-community-server-chi.vercel.app/gardeners'),
        hydrateFallbackElement:<Loading></Loading>,
        Component:GardenersProfile
      },
      {
        path:'/profile',
        Component:ProfileDetails
      },
      {
        path:'/benefitsCommunity',
        Component:BenefitsCommunity
      }
    ]
  },
  {
    path:'*',
    Component:ErrorPage
  }
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
     <Toaster>
     </Toaster>
     <RouterProvider router={router}></RouterProvider>
    </AuthProvider>
  </StrictMode>,
)
