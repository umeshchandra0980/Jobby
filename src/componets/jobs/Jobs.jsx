import './index.css'
import Cards from '../cards/Cards'
import Header from '../Headers/Header'
import { useEffect, useState } from 'react'
import { useFormState } from 'react-dom'
import Cookies from 'js-cookie'
export default function Jobs() {
  const [profileData,setProfileData] = useState([])
  const [value,setValue]=useState(true)
  const [caValue,setCardsValue]= useState(true)
  const [cardsData,SetCardsData]=useState([])
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [allJobs, setAllJobs] = useState([]); // full list
  const [filteredJobs, setFilteredJobs] = useState([]); // shown jobs
  // const [salary,setSalaray]=useState(false)

  const [selectedSalary, setSelectedSalary] = useState('');

  


  const profileusage = () => {
    const token = Cookies.get("jwt_token")
    const  URL="https://apis.ccbp.in/profile"
    const  options = {
      method:"GET",
      headers : {
        Authorization : `Bearer ${token}`},
      
    }
    const fn = async () => {
       const responce = await fetch(URL,options)
       const data = await responce.json()
       setProfileData(data)
       setCardsValue(false)
       console.log(data)


    }
    fn()
  }

  useEffect(profileusage,[])
 
const cardsUsage = () => {

  const url = "https://apis.ccbp.in/jobs"
  const token = Cookies.get("jwt_token")
  const options = {
    method:"GET",
    headers : {
      Authorization : `Bearer ${token}`},
    
  }
  
  const fnc = async ()=> {
    const responce = await fetch(url,options) 
    const data = await responce.json()
    console.log(data)
    SetCardsData(data.jobs)
    setAllJobs(data.jobs)

  }
  fnc()
}   



  useEffect(cardsUsage,[])


  const handleChange = (event) => {
    const value = event.target.value;
    const isChecked = event.target.checked;
  
    const updated = isChecked
      ? [...selectedTypes, value]
      : selectedTypes.filter(type => type !== value);
  
    setSelectedTypes(updated);
  };
  
  

  // const handleCheckboxChange = (event) => {
  //   const value = event.target.value;
  //   const isChecked = event.target.checked;
  //   console.log(value)
  // };
  
  useEffect(() => {
    if (selectedTypes.length === 0 && selectedSalary === '') {
      // Show all jobs if no filters are selected
      setFilteredJobs(allJobs);
      console.log("No filters applied, showing all jobs");
    } else if (selectedSalary !== '') {
      // Filter by salary
      const filtered = allJobs.filter((job) => {
        const salaryValue = parseInt(job.package_per_annum); // "10 LPA" → 10
        return salaryValue >= parseInt(selectedSalary.replace('L', '')) * 100000; // Convert "10L" to numeric value
      });
      setFilteredJobs(filtered);
    } else {
      // Filter by employment type
      const result = allJobs.filter((job) =>
        selectedTypes.includes(job.employment_type)
      );
      setFilteredJobs(result);
    }
  }, [selectedTypes, allJobs, selectedSalary]);
  const handleRadioChange = (event) => {
    const value = event.target.value;
    // toggle logic: deselect if clicked again
    setSelectedSalary(prev => (prev === value ? '' : value));
 
  };

  

console.log("first filtered jobs",filteredJobs)

  return (
    <div>
      <Header/>

      <div className='m' >
        <div className='main-container'>

        <div className='first-half-container'>
            <div className='profile-container'>
              {value}
            </div>

            <br/>
            <div>
      <p>Type of development</p>
  
      <div className="cheak-box">
        <input
          type="checkbox"
          value="Full Time"
          onChange={handleChange}
        />
        <p>Full time</p>
      </div>

      <div className="cheak-box">
        <input
          type="checkbox"
          value="Part Time"
          onChange={handleChange}
        />
        <p>Part time</p>
      </div>

      <div className="cheak-box">
        <input
          type="checkbox"
          value="Freelance"
          onChange={handleChange}
        />
        <p>Freelance</p>
      </div>

      <div className="cheak-box">
        <input
          type="checkbox"
          value="Internship"
          onChange={handleChange}
        />
        <p>Internship</p>
      </div>

      <br />
      <p>Salary range</p>

      <div className="cheak-box">
        <input
          type="radio"
          name="salary"
          checked={selectedSalary === '10L'}
          onChange={handleRadioChange}
        />
        <p>10 Lakhs</p>
      </div>

      <div className="cheak-box">
        <input
          type="radio"
          name="salary"
          checked={selectedSalary === '20L'}
          onChange={handleRadioChange}
        />
        <p>20 Lakhs</p>
      </div>

      <div className="cheak-box">
        <input
          type="radio"
          name="salary"
          // checked={selectedSalary === '10L'}
          onChange={handleRadioChange}
        />
        <p>30 Lakhs</p>
      </div>

      <div className="cheak-box">
        <input
          type="radio"
          name="salary"
          checked={selectedSalary === '20L'}
          onChange={handleRadioChange}
        />
        <p>40 Lakhs</p>
      </div>

      <hr />
    </div>


        </div>
        <div>
               <div>
                 <input type='search' />

                    </div>
                <div>
               
                   {caValue ? <p>Is loading </p>:

filteredJobs.map(each => {
  return <Cards obj={each} key={each.id} />
})

                   }
                </div>

        </div>

        <div>

        </div>
      </div>
    </div>
    </div>
  )
}
