
import "./index.css"

export default function Cards(props) {
    const {obj} = props
    const {company_logo_url,employment_type,id,job_description,location,package_per_annum,rating,title} = obj
  console.log(employment_type)
  return (


    <div class="job-card">
    <div class="header">
      <img src={company_logo_url} alt="company-logo" class="logo" />
      <div class="title-section">
        <h2 class="title">{title}</h2>
        <div class="rating">⭐ {rating}</div>
      </div>
    </div>
  
    <div class="details">
      <span>📍 {location}</span>
      <span>💼 {employment_type}</span>
      <span class="salary">{package_per_annum}</span>
    </div>
  
    <hr />
  
    <div class="description">
      <h3>Description</h3>
      <p>{job_description}</p>
    </div>
  </div>
  
  )
}
