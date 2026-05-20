
import { createBrowserRouter } from "react-router-dom";
import DynamicTitle from "../dynamictitle";
import Layout from "../Layout";
import NotFound from "../notfound";
import Banner from "../banner";
import Application_page from "../application_page";
import Review_application from "../review_application";
import Case_for_admin from "../case_for admin";
import Investigator_data from "../investigator_data";
import Admin from "../admin";
import User from "../user";
import Login from "../login";
import Register from "../register";
import AboutUs from "../aboutus";
import ContactUs from "../contactus";
import Case_files from "../case_files";
import Privaterouter from "./privaterouter";
import PublicRoute from "../publicrouter";
import SubmitCaseForm from "../submitcase";
import CaseTable from "../allcases";
import Hire from "../hire";
const Router = createBrowserRouter([
  {
    path: "/",
    element:<Layout />,
    children: [
      { path: "/", element:<DynamicTitle title="Home"> <Banner/></DynamicTitle>},
      { path: "/admin", element:<DynamicTitle title="Home"> <Admin></Admin> </DynamicTitle>},
      { path: "/hire", element:<DynamicTitle title="Home"> <Hire></Hire> </DynamicTitle>},
      { path: "/user/allcases", element:<DynamicTitle title="Home"> <CaseTable></CaseTable> </DynamicTitle>},
      { path: "/submit_case", element:<Privaterouter><DynamicTitle title="Home"> <SubmitCaseForm></SubmitCaseForm></DynamicTitle></Privaterouter>},
      { path: "/case_files", element:<Privaterouter> <DynamicTitle title="Home"> <Case_files></Case_files> </DynamicTitle> </Privaterouter>},
      { path: "/login", element:<PublicRoute> <DynamicTitle title="Home"> <Login></Login> </DynamicTitle></PublicRoute>},
      { path: "/about", element:<DynamicTitle title="Home"><AboutUs></AboutUs>  </DynamicTitle>},
      { path: "/contact", element:<DynamicTitle title="Home"><ContactUs></ContactUs> </DynamicTitle> },
      { path: "/register", element:<DynamicTitle title="Home"><Register></Register></DynamicTitle> },
      { path: "/user", element:<DynamicTitle title="Home"> <User /> </DynamicTitle>},
      { path: "/application", element:<DynamicTitle title="Home"> <Application_page/> </DynamicTitle>},
      { path: "/investigator_data", element:<DynamicTitle title="Home"> <Investigator_data></Investigator_data> </DynamicTitle>},
      { path: "/case_for_admin", element:<DynamicTitle title="Home"> <Case_for_admin></Case_for_admin> </DynamicTitle>},
      { path: "/review_application", element:<DynamicTitle title="Home"> <Review_application></Review_application> </DynamicTitle>},
      {path: "*",element:<DynamicTitle title="NotFound"><NotFound /></DynamicTitle>, },
    ],



  },


  
]);

export default Router;
