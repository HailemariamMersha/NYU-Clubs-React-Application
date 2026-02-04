import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import Club from './Club.jsx'

const App = () => {
	  	const [clubs, setClubs] = useState([]);
		const [openClubId, setOpenClubId] = useState(null); 

		useEffect(() => {
			async function fetchClubs() {
				const res = await fetch("/api/clubs");
				const data = await res.json();
				setClubs(data);
			}
			fetchClubs();
		}, []);
	return (
		<><h1>Joins some clubs!</h1>
		<div>
			{clubs.map((club) => (
				<Club 
					currentlyOpen={openClubId === club.id}
					clubId={club.id} 
					key={club.id}
					club={club.name} 
					members={club.members} 
					handleClick={() => {
						setOpenClubId(openClubId === club.id ? null : club.id);
					}} 
					handleSubmit={async (event) => {
						event.preventDefault();
						let newMemberName = event.target.elements.name.value.trim();
						console.log('Adding member:', newMemberName, 'to club:', club.id);
						try {
							const res = await fetch(`/api/clubs/${club.id}`, {
								method: 'POST',
								headers: { 'Content-Type': 'application/json' },
								body: JSON.stringify({ name: newMemberName })
							});
							const result = await res.json();
							if (result.success) {
								//console.log('Member added successfully:', result.club);
								let newClubs =clubs.map((c) => 
										c.id === result.club.id ? result.club : c
									); 
								setClubs(newClubs);					
								event.target.reset(); // Clear the input field
							} else {
								console.error('Error adding member:', result.error);
							}
						} catch (error) {
							console.error('Error adding member:', error);
						}				}}					
				/>
			))}
			
		</div>			
	</>
	)
}

export default App
