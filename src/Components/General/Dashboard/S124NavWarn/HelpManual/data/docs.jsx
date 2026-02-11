import React from 'react';
import Userprofile from '../images/userprofile.png';
import Registration from '../images/Registration.jpg';
import usekey from '../images/usekey.jpg';
import Userkeyemail from '../images/Userkeyemail.jpg';
import login from '../images/login1.jpg';
import loginafter from '../images/loginafter.jpg';
import forgotpassword from '../images/forgotpassword.jpg';
import afterpassword from '../images/afterpassword.jpg';
import userpassword from '../images/userpassword.jpg';
import logout from '../images/logout.jpg';
import changepassword from '../images/change_password.jpg';
import userrole from '../images/userrole.jpg';
import addrole from '../images/addrole.jpg';
import updaterole from '../images/updaterole.jpg';
import deleterole from '../images/deleterole.jpg';
import ApproveNavigationalwarning1 from '../images/ApproveNavigationalwarning1.png';
import ApproveNavigationalwarning2 from '../images/ApproveNavigationalwarning2.png';
import ZoomExtent from '../images/zoomextent.png';
import ZoomIn from '../images/zoomin.png';
import ZoomOut from '../images/zoomout.png';
import ZoomWindow from '../images/zoomwindow.png';
import FeatureInfo from '../images/featureInfo.jpg';
import Measure from '../images/Measure.png';
import DistanceMeasurement from '../images/DistanceMeasurement.jpg';
import AreaMeasurement from '../images/AreaMeasurement.jpg';
import BaseMap from '../images/BaseMap.png';
import BaseMap1 from '../images/BaseMap1.jpg';
import Advancepreamble from '../images/advance_preamble.jpg';
import LayerSwitcher from '../images/LayerSwitcher.jpg';
import Overviewmap from '../images/Overviewmap.png';
import OverviewMap1 from '../images/OverviewMap1.jpg';
import Scale from '../images/Scale.jpg';
import Scale1 from '../images/Scale1.jpg';
import MousePostion from '../images/MousePostion.jpg';
import MousePostion1 from '../images/MousePostion1.jpg';
import FeatureCatalogue1 from '../images/FeatureCatalogue1.png';
import WarningTypesManagement from '../images/WarningTypesManagement.png';
import GeneralTypesManagement from '../images/GeneralTypesManagement.png';
import TypesDetailsManagement from '../images/TypesDetailsManagement.png';
import CategoriesManagement from '../images/CategoriesManagement.png';
import relation from '../images/relation.jpg';
import Attributeimage from '../images/attribute_query_image.png';
import Performanattributequery from '../images/performan_attribute_query.jpg';
import ViewFeature from '../images/ViewFeature.jpg';
import Navigationalwarnings from '../images/Navigationalwarnings.png';
import Navigationalwarnings1 from '../images/Navigationalwarnings1.jpg';
import SearchbyInforceWarningDateRange from '../images/SearchbyInforceWarningDateRange.jpg';
import SearchbyWarningNumber from '../images/SearchbyWarningNumber.jpg';
import SearchbyWarningNumberRange from '../images/SearchbyWarningNumberRange.jpg';
import SearchAllWarningsbySpecificYear from '../images/SearchAllWarningsbySpecificYear.jpg';
import SearchCancelledWarningsbySpecificYear from '../images/SearchCancelledWarningsbySpecificYear.jpg';
import ViewingaNavigationalWarningontheMap from '../images/ViewingaNavigationalWarningontheMap.jpg';
import AddaNewTemplate from '../images/AddaNewTemplate.png';
import UpdateaTemplate from '../images/UpdateaTemplate.png';
import DeleteaTemplate from '../images/DeleteaTemplate.png';
import LocalAreaManagement from '../images/LocalAreaManagement.png';
import AddaNewLocalArea from '../images/AddaNewLocalArea.png';
import UpdateaLocalArea from '../images/UpdateaLocalArea.png';
import DeleteaLocalArea from '../images/DeleteaLocalArea.png';
import Selectthemapoptionfromuserprofile from '../images/Selectthemapoptionfromuserprofile.png';
import simpleform from '../images/simple_form.jpg';
import SimpleForm1 from '../images/SimpleForm1.png';
import Advancedataset from '../images/advance_dataset.jpg';
import Advancepart from '../images/advance_part.jpg';
import SelectYesoptiontoconfirmtheupdate1 from '../images/SelectYesoptiontoconfirmtheupdate1.png';
import RejectNavigationalwarning1 from '../images/RejectNavigationalwarning1.png';
import SelectYAMLoption from '../images/SelectYAMLoption.png';
import SelectGMLoption from '../images/SelectGMLoption.png';
import DeleteNavigationalwarning2 from '../images/DeleteNavigationalwarning2.png';
import Gml from '../images/gml.jpg';
import menuoption from '../images/menu1.png';
import Edit1 from '../images/edit1.png';
import Delete1 from '../images/delete1.png';
import Download1 from '../images/download1.png';
import Layer from '../images/layer.jpg';
import Featureinfo_new from '../images/featureinfo.png';
import Adduser1 from '../images/adduser1.jpg';
import Adduser2 from '../images/adduser2.jpg';
import Updateuser1 from '../images/updateuser1.jpg';
import Deleteuser1 from '../images/deleteuser1.jpg';
import Approve from '../images/approve.png';
import Reject from '../images/reject.png';
import Download2 from '../images/download2.png';
import Attributequery from '../images/attribute_query_ tool1.png';

export const documentationData = {
  introduction: {
    id: 'introduction',
    title: '1. Introduction',
    sections: [
      {
        id: 'navigational-warnings',
        title: 'S-124 Navigational Warnings',
        content: (
          <>
            <h4>Introduction</h4>
            <p align="justify">
              The S-124 Navigational Warnings is a digital platform designed
              to provide real-time maritime safety information for navigators. It follows
              the International Hydrographic Organization (IHO) S-124 standard, ensuring
              standardized and accurate dissemination of navigational warnings.
              This system helps mariners stay informed about potential hazards,
              temporary obstructions, military exercises, and other critical maritime
              alerts that could affect safe navigation. Users can interact with
              a dynamic map, view active warnings, plan routes,
              and access various maritime layers to enhance situational awareness.
            </p>
            <p align="justify">
              The S-124 Navigational Warnings is an essential tool for ship
              operators, maritime authorities, and navigators, ensuring safe and efficient maritime
              operations while providing role-based management for streamlined workflows.
            </p>
            <p align="justify">
              Navigational warning is defined as a message containing urgent information relevant to safe navigation broadcast to ships in accordance with the provisions of the International
              Convention for the Safety of Life at Sea, 1974, as amended.
            </p>
            <h4>Key Features</h4>
            <ul>
              <li>Compliance with S-100 Universal Hydrographic Data Model standards</li>
              <li>Create, Read, Update, and Delete navigational warnings</li>
              <li>Interactive map interface for viewing navigational warnings</li>
              <li>Import and Export warnings in GML, YAML formats</li>
              <li>Discovery of warnings with multiple options</li>
              <li>Role-based workflow to update and approve the warnings</li>
              <li>Customizable templates to edit the warning information</li>
              <li>Option to add local areas as needed</li>
              <li>Simple and advanced forms to perform CRUD operations</li>
            </ul>
          </>
        ),

      },
      {
        id: 'version',
        title: 'Version Number & Last Updated Date',
        content: (
          <>

            <p><b>Version Number:</b> 0.6.0</p>
            <p><b>Last Updated Date:</b> 14th March 2025</p>


          </>
        ),
      },
    ],
  },
  gettingStarted: {
    id: 'gettingStarted',
    title: '2. Getting Started',
    sections: [
      {
        id: 'register-user',
        title: 'Register User & Logging In',
        content: (
          <>
            <h4>Register User</h4>
            <p align="justify">Click <img src={Userprofile} alt="" className="img-fluid mt-2 mb-2" />on User profile </p>
            <p align="justify">The "User Profile" feature allows users to register and manage their account information.</p>

            <h5>Register a New User</h5>
            <ol>
              <li>Click "User Profile" button.</li>
              <li>Select "Register" option.</li>
              <li>Enter the details in registration form with following details:</li>
              <ul>
                <li>Username</li>
                <li>First Name</li>
                <li>Last Name</li>
                <li>Email</li>
                <li>Phone Number</li>
                <li>Password</li>
                <li>Confirm Password</li>

              </ul>
              <li>Click "Register" button.</li>
              <li>User will get a confirmation message that user key has been sent to the registered email Id.</li>
              <li>Validate the User with User key from Email.</li>
              <p align="justify"><strong><Note:t></Note:t> </strong> Ensure all required fields are filled in correctly before submitting the form</p>
              <img src={Registration} alt="" className="img-fluid mt-2 mb-2 image_border" />
              <img src={usekey} alt="" className="img-fluid mt-2 mb-2 image_border" />
              <img src={Userkeyemail} alt="" className="img-fluid mt-2 mb-2 image_border" />
            </ol>
            <h5> Log In to Your Account</h5>
            <ol type="1">
              <li>Click  "User Profile" button</li>
              <li>Select  "Login" option. </li>
              <li>Enter your "Username" and "Password" in the respective fields. </li>
              <li>Click "Login" button to access your account.</li>

            </ol>
            <img src={login} alt="" className="img-fluid mt-2 mb-2 image_border" />
            <img src={loginafter} alt="" className="img-fluid mt-2 mb-2 image_border" />
          </>
        ),
      },
      {
        id: 'forgot-password',
        title: 'Forgot Password & Change Password',
        content: (
          <>
            <h5>Forgot Password</h5>
            <ol type="1">
              <li>Click "User Profile" button.</li>
              <li>Select "Login" option. </li>
              <li>Click "Forgot Password" button.</li>
              <li>Enter "Username" in the provided field. </li>
              <li>Click "Submit" button. </li>
              <li>A popup message will appear: "Mail sent to registered e-mail."</li>
              <li>Check your registered email for password reset instructions. </li>
              <li>Open "Email" and click on password recovery </li>
              <li>Enter "Username" and "Recovery Password" from mail </li>

            </ol>
            <p align="justify"><strong>Note:</strong> Ensure your email or phone number is correctly registered to receive the reset instructions. </p>
            <img src={forgotpassword} alt="" className="img-fluid mt-2 mb-2 image_border" />

            <img src={afterpassword} alt="" className="img-fluid mt-2 mb-2 image_border" />

            {/* <img src={userpassword} alt="" className="img-fluid mt-2 mb-2 image_border" /> */}
            <h5 className="mt-2">Change Your Password </h5>
            <ol>
              <li>Click "User Profile" button. </li>
              <li>Select "Change Password" option. </li>
              <li>Enter the following details:
                <ul>
                  <li>Username </li>
                  <li>Old Password</li>
                  <li>New password</li>
                </ul>
              </li>
              <li>Click "Update Password" button to save the new password.  </li>
            </ol>

            <p align="justify"><strong>Note:</strong> Ensure the new password meets security requirements
              and remember to log in using the updated password next time.  </p>
            <img src={changepassword} alt="" className="img-fluid mt-2 mb-2 image_border" />


          </>
        ),
      },
      {
        id: 'Keyfeatures',
        title: 'Key Features',
        content: (
          <>
            <h4>Key Features</h4>
            <img src={Attributeimage} alt="My Image" className="img-fluid" />
            <h5 className="mt-4">Menu</h5>
            <p align="justify">The Menu option allows users to show or hide the toolset for better navigation and workspace management.<br />
              Click <img src={menuoption} alt="" className="img-fluid" />  on menu to show/hide tool set
            </p>
            <h6 className=''>Toggle the Menu: </h6>
            <ol type="1">

              <li>Click "Menu" button.   </li>
              <li>The toolset will be displayed or hidden based on the current state.   </li>

            </ol>
            <p><b>Note: </b>This feature helps users manage screen space efficiently by showing or hiding tools as needed.</p>

            <h5>Zoom Extent </h5>
            <p>The Zoom Extent feature allows users to reset the map view to its full extent.<br />
              Click <img src={ZoomExtent} alt="" className="img-fluid" /> on Zoom Extent to reset view to full map
            </p>
            <h6 className=''>Reset Map View:  </h6>
            <ol type="1">

              <li>Click "Zoom Extent" button.    </li>
              <li>The map will automatically zoom out to display the full coverage area.   </li>

            </ol>
            <p><b>Note: </b>This feature helps users quickly navigate
              back to the full map view after zooming or panning.</p>

            <h5>Zoom In </h5>
            <p>The Zoom In feature allows users to magnify the map for a more detailed view. <br />
              Click <img src={ZoomIn} alt="" className="img-fluid" /> on Zoom-in to magnify map for details
            </p>
            <h6 className=''>Magnify the Map:  </h6>
            <ol type="1">

              <li>Click  "Zoom In" button.     </li>
              <li>The map will zoom in, displaying finer details of the selected area.    </li>

            </ol>
            <p><b>Note: </b>This feature helps users closely examine
              specific regions on the map for better analysis.</p>

            <h5>Zoom Out </h5>
            <p>The Zoom Out feature allows users to reduce the map view size for a broader perspective. <br />
              Click <img src={ZoomOut} alt="" className="img-fluid" /> on Zoom-out to reduce map view size
            </p>
            <h6 className=''>Minimize the Map View:   </h6>
            <ol type="1">

              <li>Click "Zoom Out" button.     </li>
              <li>The map will zoom out, showing a larger area with less detail.  </li>

            </ol>
            <p><b>Note: </b>This feature helps users navigate to a wider area and get an overview of the map.</p>

            <h5>Zoom Window </h5>
            <p>&nbsp;The Zoom Window feature allows users to zoom into a specific selected area on the map.<br />
              Click <img src={ZoomWindow} alt="" className="img-fluid" /> on Zoom-window to zoom into selected area
            </p>
            <h6 className=''>Zoom into a Selected Area:  </h6>
            <ol type="1">

              <li>Click "Zoom Window" button. </li>
              <li>Click and drag on the map to draw a rectangle around the desired area</li>
              <li>Release the mouse button, and the map will zoom into the selected region. </li>

            </ol>
            <p><b>Note: </b>This feature helps users focus on a specific area of interest with precision.</p>


            <h5>Feature Info</h5>
            <p>&nbsp;The Feature Information allows users to retrieve detailed attributes
              Click <img src={Featureinfo_new} alt="" className="img-fluid" /> on feature info
            </p>
            <h6 className=''>Retrieve Feature Information:  </h6>
            <ol type="1">

              <li>Click "Feature Info" button.  </li>
              <li>Select "Navigational Warning" on the map. </li>
              <li>The system queries the "Geo Server" and displays relevant information, including:  </li>
              <ul>
                <li>
                  Coordinates
                </li>
                <li>Descriptions </li>
                <li>Classifications </li>
                <li>Other metadata </li>
              </ul>
            </ol>
            <img src={FeatureInfo} alt="" className="img-fluid image_border mt-2 mb-2 " />
            <p className='mt-3'><b>Note: </b>This feature helps users gain detailed insights into selected map features for better analysis and decision-making.</p>

            <h5>Measure</h5>
            <p>The Measure allows you to calculate distances and areas directly
              on the map. You can measure the
              distance between two points or determine the area of a selected region.
              Click <img src={Measure} alt="" className="img-fluid" /> on Measure
            </p>
            <h6>Steps to use the Measure:</h6>
            <ol type="i" className='mb-2'>
              <li style={{ fontWeight: "500" }}>Distance Measurement</li>
              <ol type='1' className='mb-3'>
                <li>Click "Measure" button. </li>
                <li>From the dropdown, select "Distance Measurement". </li>
                <li>Choose the unit of measurement (Meters, Kilometres, Miles, or Feet) from the dropdown.  </li>
                <li>Click "Measure" button to activate the tool.  </li>
                <li>Click  on the map to place the first point, then click again to place the second point. </li>
                <li>The measured distance between the two points will be displayed. </li>
                <li>To clear the measurement, click the "Clear" button.  </li>
              </ol>

              <img src={DistanceMeasurement} alt="" className="img-fluid image_border" />

              <li className='mt-4 mb-2' style={{ fontWeight: "500" }}>Area Measurement </li>
              <ol type='1'>
                <li>Click "Measure" button. </li>
                <li>From the dropdown, select "Area Measurement".  </li>
                <li>Choose the unit of measurement (Square Meters, Square Kilometres, Square Miles, or Square Feet) from the dropdown. </li>
                <li>Click "Measure" button to activate the tool.   </li>
                <li>Click on the map to draw a polygon by placing multiple points to define an area. </li>
                <li>Double-click or close the polygon to complete the measurement. The calculated area will be displayed.  </li>
                <li>To clear the measurement, click the "Clear" button.  </li>
              </ol>
            </ol>
            <img src={AreaMeasurement} alt="" className="img-fluid mt-3 image_border" />

            <h5 className="mt-4">Base Map</h5>
            <p>The Base Map feature allows users to switch between different map styles,
              enhancing visualization and analysis based on their needs.
              Click <img src={BaseMap} alt="" className="img-fluid image_border" /> on Base Map
            </p>
            <h6>Steps to use the Base Map Feature: </h6>
            <ol type='1'>
              <li>
                Click "Base Map" button.
              </li>
              <li>A map gallery will open, displaying various available map styles. </li>
              <li>Select a preferred map style from the following options:
                <ul>
                  <li>Road – Standard road map view. </li>
                  <li>Labels – Displays only labels and boundaries. </li>
                  <li>Road Dark – Dark-themed road map for better contrast. </li>
                  <li>OSM (OpenStreetMap) – Open-source map with detailed global coverage. </li>
                  <li>GEBCO – Global bathymetric (ocean depth) map. </li>

                </ul>
              </li>
              <li>The selected map style will be applied immediately for improved visualization</li>
            </ol>
            <p><b>Note: </b>You can switch between different base maps anytime for better clarity and analysis. </p>
            <img src={BaseMap1} alt="" className="img-fluid mt-1 image_border" />

            <h5 className="mt-4">S-124 Navigational Warnings:</h5>
            <p>The S-124 "Navigational Warnings" feature allows users to view and search active maritime warnings for safe navigation.
              Click <img src={Navigationalwarnings} alt="" className="img-fluid" /> S-124 Navigational warnings
            </p>
            <h6> Steps to use the S-124 Navigational Warnings Feature:  </h6>
            <ol type='1'>
              <li>
                Click "S-124 Navigational Warnings" to open the "Active Warning List" window.
              </li>
              <li>Use one of the following search methods to find navigational warnings: </li>
              <ul>
                <li>	All in-force warnings</li>
                <li>	In-force Warning (Date Range)</li>
                <li>	By Warning Number</li>
                <li>	By Warning Number Range</li>
                <li>	All Warnings by Specific Year</li>
                <li>	Cancelled Warnings by Specific Year</li>
              </ul>
            </ol>
            <h6> Viewing a Navigational Warning on the Map:  </h6>
            <ol type='1'>
              <li>
                Select warning from the list.
              </li>
              <li>The selected warning will be highlighted on the map for easy identification </li>
            </ol>
            <img src={Navigationalwarnings1} alt="" className="img-fluid image_border mt-1" />

            <h5 className="mt-4">Layer Switcher</h5>
            <p>&nbsp; The Layer Switcher feature allows users to control the visibility and transparency
              of different map layers for better customization and analysis. Click <img src={Layer} alt="" className="img-fluid" />on Layer Switcher.</p>
            <h6>Steps to use the Layer Switcher: </h6>
            <ol type='1'>
              <li>Click "Layer Switcher" button to open the layer selection panel. </li>
              <li>Select or deselect checkboxes to turn specific layers on or off as needed.</li>
              <li>Click on "Zoom Extent" to reset the view to the full map. </li>
              <li>Adjust the "Opacity" slider to control the transparency level of a layer, making the underlying map more or less visible. </li>

            </ol>
            <img src={LayerSwitcher} alt="" className="img-fluid mt-2 image_border mb-2" />
            <p><strong>Note: </strong>The Layer Switcher helps manage and customize the map by
              allowing users to display only
              the relevant layers for their analysis.</p>

            <h5>Overview Map </h5>


            <p>The Overview Map provides a smaller, zoomed-out
              version of the main map, helping users quickly understand
              the broader geographical context. Click  <img src={Overviewmap} alt="" className="img-fluid" /> on Overview Map. </p>
            <h6> View the Overview Map:  </h6>


            <ol type='1'>
              <li>Click "Overview" button. </li>
              <li>A smaller version of the map will appear, displaying the current area in a zoomed-out view. </li>
              <li>Use this overview to navigate or get a better sense of the surrounding locations. </li>
            </ol>

            <img src={OverviewMap1} alt="" className="img-fluid mt-2 image_border mb-2" />
            <p><strong>Note: </strong>This feature helps users maintain spatial awareness while exploring specific areas on the main map. </p>

            <h5>Scale </h5>
            <img src={Scale} alt="" className="img-fluid mt-2 mb-2" />
            <p>The Scale on a map represents the relationship between distances on the map and actual
              distances on the Earth's surface. </p>
            <h6>Understanding Scale:   </h6>


            <ol>
              <li>A smaller scale (e.g., 1:1,000,000) shows a larger area with less detail.  </li>
              <li>A larger scale (e.g., 1:10,000) displays a smaller area with more detail.  </li>
              <li>The scale helps users estimate real-world distances based on map measurements. </li>
            </ol>

            <img src={Scale1} alt="" className="img-fluid mt-2 mb-2 image_border" />
            <p><strong>Note: </strong>This feature is essential for accurate navigation, measurement, and spatial analysis. </p>

            <h5>Mouse Position </h5>
            <img src={MousePostion} alt="" className="img-fluid mt-2 mb-2" />
            <p>The Mouse Position feature displays the current coordinates of the cursor on the map in real-time.  </p>
            <h6>Key Features: </h6>
            <ul>
              <li>Shows latitude/longitude or X/Y coordinates of the cursor’s position. </li>
              <li>Helps users determine precise locations on the map.</li>
              <li>Coordinates update dynamically as the mouse moves. </li>
            </ul>
            <img src={MousePostion1} alt="" className="img-fluid mt-2 mb-2 image_border" />
            <p><strong>Note: </strong>This feature is useful for navigation, measurement, and identifying specific geographic locations. </p>
          </>
        )
      }
    ],
  },
  coreFeatures: {
    id: 'Settings',
    title: '3. Settings',
    sections: [
      {
        id: 'roles-responsibilities',
        title: 'Roles & Responsibilities',
        content: (
          <>
            <h4>Roles & Responsibilities</h4>
            <p align="justify">The platform provides different levels of access based on user roles:</p>
            <ul>
              <li><strong>Admin: </strong>Has full control, including creating,
                approving, rejecting, deleting warnings, and downloading
                them in YAML and GML formats. Also manages the dashboard,
                user roles, feature catalogue imports, warning types, general types, type details,
                categories, relations, templates, and local areas.</li>
              <li><strong>QA: </strong>Can only approve or reject warnings.</li>
              <li><strong>Editor: </strong>Can create, edit, and delete warnings.</li>
              <li><strong>Guest: </strong>Can only download warnings</li>
            </ul>
            <p align="justify">The S-124 Navigational Warnings website is an essential tool
              for ship operators, maritime authorities, and navigators, ensuring safe
              and efficient maritime operations
              while providing role-based management for streamlined workflows.</p>
            <h5>Roles Management </h5>
            <p>The User Roles section allows administrators
              to define and manage roles for different users within the system</p>
            <ol type='i'>
              <li style={{ fontWeight: '500' }}> Add a New Role: </li>
              <ol type='1'>
                <li>Click "User Profile" icon </li>
                <li>Select "Settings" option</li>
                <li>Select "User" option</li>
                <li>Navigate to the "Roles" section.</li>
                <li>Click "Add Role" button.</li>
                <li>Enter the following details: </li>
                <ul style={{ listStyleType: "circle" }}>
                  <li>Role Name</li>
                  <li>Description </li>
                </ul>
                <li>Click "Save" button. </li>
                <li>The newly added role will be displayed in the table below. </li>
                <li>Use the "Search" bar to find the added role. </li>
              </ol>
              <p><strong>Note: </strong>Roles help manage user permissions and
                access levels within the system. </p>

              <img src={userrole} alt="" className="img-fluid mt-2 mb-2 image_border" />
              <img src={addrole} alt="" className="img-fluid mt-2 mb-2 image_border" />
              <li style={{ fontWeight: '500' }}>Update a Role: </li>
              <ol>
                <li>Locate the role you want to update in the table. </li>
                <li>Click "Update" button next to the role. </li>
                <li>Edit the "Description" field as needed. </li>
                <li>Click the "Save" button to apply changes. </li>
              </ol>
              <img src={updaterole} alt="" className="img-fluid mt-2 mb-2 image_border" />
              <li style={{ fontWeight: '500' }}>Delete a Role: </li>
              <ol>
                <li>Locate the role you want to delete in the table.  </li>
                <li>Click "Delete" button next to the role. </li>
                <li>A confirmation popup will appear.  </li>
                <li>Click “Yes” to delete role or "No" to close window.  </li>
              </ol>
              <img src={deleterole} alt="" className="img-fluid mt-2 mb-2 image_border" />
            </ol>
            <h5>User Management </h5>
            <p>The “User Management” section allows administrators
              to add, update, and delete users in the system.</p>
            <ol type='i'>
              <li style={{ fontWeight: '500' }}> Add a New User: </li>
              <ol type='1'>
                <li>Click “Add User” button.  </li>
                <li>Complete the user form with the following details:
                  <ul style={{ listStyleType: "circle" }}>
                    <li>User Name </li>
                    <li>First Name </li>
                    <li>Last Name </li>
                    <li>Role (Select from the available roles)  </li>

                    <li>Email  </li>
                    <li>Password  </li>
                    <li>Phone Number  </li>
                  </ul></li>
                <li>Click “Save” button to submit the form. </li>
                <li>The newly added user will be displayed in the table below. </li>
                <li>Use “Search” bar to find the added user.</li>
                <img src={Adduser1} alt="" className="img-fluid mt-2 mb-2 image_border" />
                <img src={Adduser2} alt="" className="img-fluid mt-2 mb-2 image_border" />
              </ol>
              <li style={{ fontWeight: '500' }}>Update a User: </li>
              <ol>
                <li>Locate the user you want to update in the table. </li>
                <li>Click “Update” button next to the user. </li>
                <li>Edit the necessary fields (e.g., First Name,
                  Last Name, Role, Email, and Phone Number). </li>
                <li>Click “Save” button to apply changes.</li>
              </ol>
              <img src={Updateuser1} alt="" className="img-fluid mt-2 mb-2 image_border" />

              <li style={{ fontWeight: '500' }}>Delete a User: </li>
              <ol>
                <li>Locate the user you want to delete in the table.  </li>
                <li>Click “Delete” button next to the user.  </li>
                <li>A confirmation popup will appear.  </li>
                <li>Click “Yes” to delete user or "No" to close window.</li>
              </ol>
              <img src={Deleteuser1} alt="" className="img-fluid mt-2 mb-2 image_border" />

              <p><strong>Note:</strong> Deleting a user is irreversible and will remove their access from the system.</p>
            </ol>
          </>
        ),
      },
      {
        id: 'feature-catalogue',
        title: 'Feature Catalogue',
        content: (
          <>
            <h5>Feature Catalogue</h5>

            <p align="justify">The Feature Catalogue section allows users
              to upload and manage XML files related to feature catalogues. </p>
            <h6> Upload a Feature Catalogue File:</h6>
            <ol type='1'>
              <li>Click "Feature Catalogue Browse" option. </li>
              <li>Select the appropriate "XML" file from your system for upload.</li>
              <li>Click "Save" button. </li>
              <li>Upon saving, the uploaded file will be displayed in the table below. </li>
              <li>Use the "Search" bar to find the added file.</li>
            </ol>

            <img src={FeatureCatalogue1} alt="" className="img-fluid mt-2 mb-2 image_border" />

            <h5>Warning Types Management</h5>

            <p align="justify">The Warning Types section allows users to search
              and manage different types of warnings in the system. </p>
            <h6>Search for a Warning Types:</h6>
            <ol type='1'>
              <li>Click "Warning Types" option. </li>
              <li>Click "Search" box. </li>
              <li>Enter the warning type name or keyword. </li>
              <li>The matching warning types will be displayed in the table. </li>

            </ol>
            <p><strong>Note: </strong>This feature helps users quickly locate specific warning types for better navigation and management. </p>
            <img src={WarningTypesManagement} alt="" className="img-fluid image_border mt-2 mb-2" />
            <h5>General Types Management   </h5>
            <p align="justify">The General Types section allows users to search and manage
              different Navwarn Type General and their definitions.</p>

            <h6>Search for a General Types:</h6>
            <ol type='1'>
              <li>Click "General Types" option. </li>
              <li>Click "Search" box.  </li>
              <li>Enter the Navwarn Type General or Definition keyword.  </li>
              <li>The matching records will be displayed in the table. </li>
            </ol>

            <img src={GeneralTypesManagement} alt="" className="img-fluid image_border mt-2 mb-2" />
            <p><strong>Note: </strong>This feature helps users quickly find specific general types and their corresponding definitions. </p>
            <h5>Types Details Management   </h5>
            <p align="justify">The Types Details section allows users to search and manage
              different Navwarn Types and their definitions.</p>

            <h6>Search for a Type Details: </h6>
            <ol type='1'>
              <li>Click "Types Details" option.</li>
              <li>Click "Search" box.</li>
              <li>Enter the Navwarn Type or Definition keyword.</li>
              <li>The matching records will be displayed in the table.</li>
            </ol>

            <img src={TypesDetailsManagement} alt="" className="img-fluid image_border mt-2 mb-2" />
            <p><strong>Note: </strong>This feature helps users quickly locate specific Navwarn Types and their
              corresponding definitions for better reference and management.  </p>
            <h5> Categories Management  </h5>
            <p align="justify"> The Categories section allows users to search and manage different
              categories within the system. </p>

            <h6>Search for a Categories:</h6>
            <ol type='1'>
              <li>Click "Categories" option. </li>
              <li>Click "Search" box. </li>
              <li>Enter the Category Name or related keyword. </li>
              <li>The matching categories will be displayed in the table. </li>
            </ol>

            <img src={CategoriesManagement} alt="" className="img-fluid image_border mt-2 mb-2" />
            <p><strong>Note: </strong> This feature helps users quickly locate specific categories
              for better organization and reference.
            </p>
            <h5> Relation Management  </h5>
            <p align="justify">The Relation section allows users to search and manage the relationships
              between General Types, Categories, and Types Details within the system.  </p>

            <h6>Search for a Relation: </h6>
            <ol type='1'>
              <li>Click "Relation" option. </li>
              <li>Click "Search" box.  </li>
              <li>Enter the General Type, Category, or Types Details keyword.  </li>
              <li>The matching records will be displayed in the table. </li>
            </ol>


            <img src={relation} alt="" className="img-fluid mt-2 image_border mb-2" />

            <p><strong>Note: </strong> This feature helps users quickly locate specific categories
              for better organization and reference.
            </p>

          </>
        ),
      },

      {
        id: 'templates',
        title: 'Templates',
        content: (
          <>
            <h5>Template</h5>
            <p align="justify"> The Templates section allows users to create, update, and manage
              templates within the system. </p>
            <ol type='i'>
              <li style={{ fontWeight: '500' }}>Add a New Template</li>
              <ol type='1'>
                <li>Click "Templates" option. </li>
                <li>Click "Add Template" button. </li>
                <li>Complete the form with the following details: </li>
                <ul style={{ listStyleType: "circle" }}>
                  <li>Name </li>
                  <li>General Type </li>
                  <li>Category</li>
                  <li>Type Details</li>
                  <li>Custom Details</li>
                </ul>
                <li>Click the Save button to submit the form.  </li>
                <li>The newly added template will be displayed in the table below. </li>
                <li>Use the Search bar to find the added template. </li>
              </ol>

              <img src={AddaNewTemplate} alt="" className="img-fluid image_border mt-2 mb-2" />


              <li style={{ fontWeight: '500' }}>Update a Template</li>
              <ol type="1">
                <li>Locate the template you want to update in the table.</li>
                <li>Click "Update" button next to the template</li>
                <li>Edit the "Custom Details" field as needed. </li>
                <li>Click the "Save" button to apply changes.</li>
              </ol>

              <img src={UpdateaTemplate} alt="" className="img-fluid image_border mt-2 mb-2" />

              <li style={{ fontWeight: '500' }}>Delete a Template</li>
              <ul type="1">
                <li>Locate the template you want to delete in the table.</li>
                <li>Click "Delete" button next to the template. </li>
                <li>A confirmation popup will appear.  </li>
                <li>Click “Yes” to delete template or "No" to close window.</li>
              </ul>

              <img src={DeleteaTemplate} alt="" className="img-fluid mt-2 image_border mb-2" />
              <p><strong>Note: </strong> Managing templates efficiently helps maintain standardized formats for
                different types of data.  </p>
            </ol>
          </>
        ),
      },
      {
        id: 'local-area',
        title: 'Local Areas',
        content: (<>
          <h5>Local Areas</h5>
          <p align="justify"> The Local Areas section allows users to add, update, and manage designated
            areas on the map with relevant attributes.
          </p>

          <img src={LocalAreaManagement} alt="Local Areas Management" className="img-fluid image_border mt-2 mb-2" />

          <ol type="i">
            <li style={{ fontWeight: '500' }}>Add a New Local Areas</li>
            <ol type="1">
              <li>Click "Local Areas" section.</li>
              <li>Click "Add Local Areas" button.</li>
              <li>Complete the form with the following details:</li>
              <ul style={{ listStyleType: "circle" }}>
                <li>Name</li>
                <li>Description</li>
                <li>Area Type</li>
                <li>Message Type</li>
                <li>Coordinates (Draw a polygon on the map; the field will automatically update with longitude and latitude coordinates, with a delete option.)</li>
              </ul>
              <li>Click "Save" button to submit the form.</li>
              <li>Import Local Area File: Upload a YAML, GML, CSV, JSON, or XLSX file to create a local area on the map.</li>
              <li>Use the Search bar to find the added Local Areas in the table.</li>
            </ol>

            <img src={AddaNewLocalArea} alt="Add a New Local Areas" className="img-fluid image_border mt-2 mb-2" />

            <li style={{ fontWeight: '500' }}>Update a Local Areas</li>
            <ol type="1">
              <li>Locate the Local Areas you want to update in the table.</li>
              <li>Click "Update" button next to the Local Areas.</li>
              <li>Edit the necessary fields:</li>
              <ul style={{ listStyleType: "circle" }}>
                <li>Description</li>
                <li>Area Type</li>
                <li>Message Type</li>
                <li>Coordinates (Delete longitude and latitude coordinates or redraw the polygon on the map.)</li>
              </ul>
              <li>Click "Save" button to apply the changes.</li>
            </ol>

            <img src={UpdateaLocalArea} alt="Update a Local Areas" className="img-fluid image_border mt-2 mb-2" />

            <li style={{ fontWeight: '500' }}>Delete a Local Areas</li>
            <ol type="1">
              <li>Locate the Local Areas you want to delete in the table.</li>
              <li>Click "Delete" button next to the Local Areas.</li>
              <li>A confirmation popup will appear.</li>
              <li>Click “Yes” to delete local areas or "No" to close window.</li>
            </ol>

            <img src={DeleteaLocalArea} alt="Delete a Local Areas" className="img-fluid image_border mt-2 mb-2" />
            <img src={Selectthemapoptionfromuserprofile} alt="Select the Map Option" className="img-fluid mt-2 image_border mb-2" />
            <p><strong>Note: </strong> Managing local areas helps users define and visualize specific
              geographical zones on the map for better analysis and navigation.  </p>
          </ol>
        </>
        ),
      },
    ],
  },
  howTo: {
    id: 'howTo',
    title: '4. How to',
    sections: [
      {
        id: 'attribute-query',
        title: 'Attribute Query',
        content: (
          <>
            <h5>Attribute Query </h5>
            <p align="justify">The Attribute Query  allows users to search
              and filter map features based on specific attributes.
              Click <img src={Attributequery} alt="" className="img-fluid" /> on this Attribute query
            </p>
            <h6>Perform an Attribute Query:
            </h6>
            <ol type="1">
              <li>Click "Attribute Query" option. </li>
              <li>Select "Product" from the dropdown menu.  </li>
              <li>Click "Search Box" and select the "Navigational Warning ID" from the list. </li>
              <li>The corresponding map features will be displayed based on the selected attribute.  </li>

            </ol>
            <img src={Performanattributequery} alt="" className="img-fluid image_border" />
            <h6 className='mt-4'>View Feature Details: </h6>
            <ol type="1">

              <li>Select "Feature" from the search results.  </li>
              <li>Click "Feature Info" option.  </li>

              <li>A detailed view of the selected feature will be displayed, providing additional information.   </li>

            </ol>
            <img src={ViewFeature} alt="" className="img-fluid image_border" />
            <p className='mt-2'><b>Note: </b>This feature helps users quickly locate specific map elements by filtering based on predefined attributes. </p>
          </>
        ),
      },

      {
        id: 'create-navigational',
        title: 'Create a Navigational Warning',
        content: (<>
          <h5>Create Navigational Warning

          </h5>
          <ol>
            <li>Login with "Admin Role" or "Editor Role" </li>
            <li>Created warning in “Green” colour</li>
            <li>Click “S-124 Navigational warning” icon to create navigational warnings</li>
          </ol>
          <h6>Simple:</h6>
          <ol>
            <li>Create "Navigational Warning" with "Simple" </li>
            <li>Enter the details in the form</li>
            <li>Click "Save" button</li>
            <li>Click “Reset” button to clear the text in fields </li>
            <img src={simpleform} alt="simpleform" className="img-fluid image_border mt-2 mb-2" />
            <img src={SimpleForm1} alt="simpleform" className="img-fluid image_border mt-2 mb-2" />

          </ol>
          <h6>Advance</h6>
          <ol>
            <li>Create "Navigational Warning" with "Advance"</li>
            <li>Turn on "Toggle" button to get advance form</li>
            <li>Enter the details in “Advance form” manually or Import YAML/GML/JSON file </li>
            <li>Click "Save" button</li>
            <li>Click “Reset” button to clear the text in fields </li>
          </ol>
          <img src={Advancedataset} alt="Advance Dataset" className="img-fluid image_border mt-2 mb-2" />
          <img src={Advancepreamble} alt="Advance Dataset" className="img-fluid image_border mt-2 mb-2" />
          <img src={Advancepart} alt="Advancepart" className="img-fluid image_border mt-2 mb-2" />
        </>),
      },
      {
        id: 'search-navigational',
        title: 'Search Navigational Warnings',
        content: (
          <>
            <h5>Search Navigational Warnings</h5>
            <p align="justify">The "S-124 Navigational Warnings" feature allows users to view and search
              active maritime warnings for safe navigation.<br />
              Click <img src={Navigationalwarnings} alt="" className="img-fluid" /> on S-124 Navigational warnings
            </p>
            <h6> Steps to use the S-124 Navigational Warnings Feature:  </h6>
            <ol type='1'>
              <li>
                Click on "S-124 Navigational Warnings" to open the "Active Warning List" window.
              </li>
              <li>Use one of the following search methods to find navigational warnings: </li>
            </ol>
            <ol type='i' className='mt-2'>
              <li style={{ fontWeight: "500" }}>Search by All in-force Warnings</li>

              <ol type='1'>
                <li>Select "All in-force Warnings" from the dropdown.</li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus. </li>
                <li>Click "Search" button to retrieve warnings within the selected date range.  </li>
                <li>Click the "Clear Filter" button to reset the search results</li>

              </ol>
              <img src={Navigationalwarnings1} alt="" className="img-fluid image_border mt-1" />
              <li className="mt-4" style={{ fontWeight: "500" }}>Search by In-force Warning (Date Range) </li>
              <ol type='1'>
                <li>Select "In-force Warning by Date Range" from the dropdown.  </li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus. </li>
                <li>Select "Start Date" and "End Date" from the calendar.  </li>
                <li>Click "Search button" to retrieve warnings within the selected date range.   </li>
                <li>Click the "Clear Filter" button to reset the search results.  </li>
              </ol>

              <img src={SearchbyInforceWarningDateRange} alt="" className="img-fluid image_border mt-2" />
              <li className="mt-4" style={{ fontWeight: "500" }}> Search by Warning Number </li>
              <ol type='1'>
                <li>Select "By Warning Number" from the dropdown. </li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus. </li>
                <li>	Enter "Warning Number" and "Year".  </li>
                <li>	Click "Search" button to find the specific warning.   </li>
                <li>Click the "Clear Filter" button to reset the search results.  </li>
              </ol>
              <img src={SearchbyWarningNumber} alt="" className="img-fluid image_border mt-2" />

              <li className="mt-4" style={{ fontWeight: "500" }}>Search by Warning Number Range </li>
              <ol type='1'>
                <li>Select "By Warning Number Range" from the dropdown. </li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus. </li>
                <li>	Enter "Warning Number Range" and "Year."  </li>
                <li>	Click "Search" button to find warnings within the specified range.   </li>
                <li>Click the "Clear Filter" button to reset the search results.  </li>
              </ol>
              <img src={SearchbyWarningNumberRange} alt="" className="img-fluid image_border mt-2" />
              <li className="mt-4" style={{ fontWeight: "500" }}> Search All Warnings by Specific Year  </li>
              <ol type='1'>
                <li>Select "All Warnings by Specific Year" from the dropdown.  </li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus.  </li>
                <li>Select "Year" from the dropdown menu.    </li>
                <li>Click "Search" button to display all warnings for that year.   </li>
                <li>Click the "Clear Filter" button to reset the search results.   </li>
              </ol>
              <img src={SearchAllWarningsbySpecificYear} alt="" className="img-fluid image_border mt-2" />
              <li className="mt-4" style={{ fontWeight: "500" }}> Search Cancelled Warnings by Specific Year  </li>
              <ol type='1'>
                <li>Select "Cancelled Warnings by Specific Year" from the dropdown.   </li>
                <li>Choose "Warning Type" and "Message Type" from the dropdown menus.   </li>
                <li>Select "Year" from the dropdown menu.    </li>
                <li>Click "Search "button to display all cancelled warnings for that year.   </li>
                <li>Click the "Clear Filter" button to reset the search results.    </li>
              </ol>
              <img src={SearchCancelledWarningsbySpecificYear} alt="" className="img-fluid image_border mt-2" />

            </ol>
            <h6 className="mt-4">Viewing a Navigational Warning on the Map </h6>
            <ol type='1'>
              <li>Select a warning from the list. </li>
              <li>The selected warning will be highlighted on the map for easy identification</li>
            </ol>
            <img src={ViewingaNavigationalWarningontheMap} alt="" className="img-fluid image_border mt-2" />
            <p className='mt-1'><strong>Note:</strong> Ensure you use the appropriate filters to refine your search effectively.</p>
          </>
        ),
      },
      {
        id: 'edit-navigational',
        title: 'Edit a Navigational Warning',
        content: (
          <>
            <h5>Edit Navigational Warning</h5>
            <ol>
              <li>Login with "Admin Role" and "Editor Role"</li>
              <li>Click "S-124 Navigational Warning" icon</li>
              <li>Select both “Created” and “Rejected” navigational warning from “Active warning List”</li>
              <li>Click selected warning on map</li>
              <li>Select "Update Feature" option</li>
              <li>"Edit" and "Update" the warning as required</li>
              <li>“Rejected” warning turns into “Green” colour after updating</li>
              <li>Click <img src={Edit1} alt="" className="img-fluid" /> on this close icon to “Cancel Edit”</li>
              <li>Click “Yes” or “No” option to confirm or cancel the Edit</li>
            </ol>
            <img src={SelectYesoptiontoconfirmtheupdate1} alt="SelectYesoptiontoconfirmtheupdate1" className="img-fluid image_border mt-2 mb-2" />
          </>
        ),
      },
      {
        id: 'approve-navigation',
        title: 'Approve a Navigational Warning',
        content: (
          <>

            <h5>Approve Navigational warning</h5>
            <ol>
              <li>Login with "Admin Role" and "QA Role"</li>
              <li>Click "S-124 Navigational Warning" icon</li>
              <li>Verify the created navigational warning details</li>
              <li>Click <img src={Approve} alt="" className="img-fluid image_border" /> on this arrow button to approve the warning</li>
              <li>After approving the warning turns into “Magenta” colour</li>
            </ol>
            <img src={ApproveNavigationalwarning1} alt="" className="img-fluid image_border mt-2 mb-2" />
            <img src={ApproveNavigationalwarning2} alt="" className="img-fluid image_border mt-2 mb-2" />
          </>
        ),
      },
      {
        id: 'reject-navigation',
        title: 'Reject Navigational Warning',
        content: (
          <>
            <h5>Reject Navigational warning</h5>
            <ol>
              <li>Verify the created navigational warning details </li>
              <li>Click <img src={Reject} alt="" className="img-fluid image_border" /> on this button to reject the navigational warning </li>
              <li>Warnings that are rejected will be removed from the list</li>
            </ol>
            <img src={RejectNavigationalwarning1} alt="" className="img-fluid image_border mt-2 mb-2" />
          </>
        ),
      },
      {
        id: 'download-files',
        title: 'Download YAML and GML file',
        content: (
          <>
            <h5>Download YAML and GML file</h5>
            <ol>
              <li>Login with "Admin Role" and "Guest Role"</li>
              <li>Click "S-124 Navigational Warning" icon</li>
              <li>Select "Navigational Warning" from “Active warning List”</li>
              <li>Click <img src={Download2} alt="" className="img-fluid image_border" /> on this button to download the "YAML" and "GML" file </li>
              <li>Select "YAML" option to download navigational warning file </li>
              <li>Select "GML" option to download navigational warning file </li>
              <li>Verify or update the "Dataset Information" </li>
              <li>Click “OK” button </li>
            </ol>
            <img src={SelectGMLoption} alt="" className="img-fluid image_border mt-2 mb-2" />
            <img src={SelectYAMLoption} alt="" className="img-fluid image_border mt-2 mb-2" />
            <img src={Gml} alt="" className="img-fluid image_border mt-2 mb-2" />

          </>
        ),
      },
      {
        id: 'delete-navigation',
        title: 'Delete Navigational Warning',
        content: (
          <>
            <h5>Delete Navigational Warning</h5>
            <ol>
              <li>Login with "Admin Role" and "Editor Role"</li>
              <li>Click "S-124 Navigational Warning" icon</li>
              <li>Select "Navigational Warning" from “Active warning List”</li>
              <li>Click <img src={Delete1} alt="" className="img-fluid" /> on this "Delete" button to delete navigational warning</li>
              <li>Click "Yes" to confirm or "No" to cancel the navigational warning</li>
            </ol>

            <img src={DeleteNavigationalwarning2} alt="DeleteNavigationalwarning2" className="img-fluid image_border mt-2 mb-2" />
          </>
        ),
      },
    ],
  },
  contactSupport: {
    id: 'contactSupport',
    title: '5. Contact & Support',
    sections: [
      {
        id: 'email',
        title: 'Email',
        content: (
          <>
            <h5> Contact & Support</h5>
            <div class="col-6 mt-4">
              <div class="">
                <div class="card-body">
                  <p>
                    <b>Email: </b>
                    <a href="https://outlook.office.com/mail/deeplink/compose?to=info@iictechnologies.com"
                      target="_blank" class="text-decoration-none text-dark">
                      info@iictechnologies.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </>
        ),
      },
    ],
  },
};
