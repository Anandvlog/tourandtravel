import { useState } from 'react'

function TripPlanner() {
  const [request, setRequest] = useState('3-day family trip to Goa')
  const [plan, setPlan] = useState(false)
  return <section className="planner"><div className="planner-copy"><p className="eyebrow">AI TRIP PLANNER</p><h2>Tell us your dream trip. We’ll map the magic.</h2><p>Build a practical itinerary with routes, experiences, suggested stays, travel options, and a clear estimated budget.</p><div className="planner-tags"><span>Family trips</span><span>Multi-city</span><span>Weekend escapes</span></div></div><div className="planner-box"><label>What are you planning?<textarea value={request} onChange={(event) => setRequest(event.target.value)} /></label><div className="planner-controls"><select aria-label="Traveller count"><option>2 travellers</option><option>Family of 4</option><option>Group of 8+</option></select><select aria-label="Budget"><option>Comfort budget</option><option>Value budget</option><option>Premium budget</option></select></div><button className="planner-submit" onClick={() => setPlan(true)}>Generate my trip <span>✦</span></button>{plan && <div className="plan-result"><b>Suggested plan for: {request}</b><p>Day 1: arrival and local discovery · Day 2: signature experiences · Day 3: relaxed checkout.</p><div><span>Est. ₹18,400</span><span>Best fit: Sedan</span><span>3 nights</span></div></div>}</div></section>
}

export default TripPlanner
