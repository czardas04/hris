var chart_config = {
	chart: {
		container: "#custom-colored",
		rootOrientation:  'NORTH', // NORTH || EAST || WEST || SOUTH
		nodeAlign: "BOTTOM",
		connectors: {
			type: 'step'
		},
		node: {
			HTMLclass: 'nodeExample1'
		}
	},
	nodeStructure: {
		text: {
			name: "Meynard Halili",
			title: "Chief Executive Officer"
		},
		image: "../headshots/2.jpg",
		children: [
			{   
				text:{
					name: "Anicia Paeldon",
					title: "President",
				},
				image: "../headshots/97-099.jpg",
				HTMLclass: 'light-gray',
				children: [
					{
						text:{
							name: "Evangeline Bugayong",
							title: "Finance Department Head/VP Finance"
						},
						HTMLclass: 'light-gray',
						image: "../headshots/86-010.jpg",
						children: [
							{
								text:{
									name: "Evelyn Ramos",
									title: "Finance Director"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/80-001.jpg",
							},
							{
								text:{
									name: "Elvira Santiago",
									title: "Finance Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/86-008.jpg",
							}
						]
					},
					{
						text:{
							name: "Daisy Barquin",
							title: "Sales Department Head/VP Sales"
						},
						HTMLclass: 'light-gray',
						image: "../headshots/95-015.jpg",
						children: [
							{
								text:{
									name: "Marie Cheryl Cruz",
									title: "Sales and Services Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/00-061.jpg"
							},
							{
								text:{
									name: "Noe Ananca",
									title: "Sales and Services Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/00-063.jpg"
							}
						]
					},
					{
						text:{
							name: "Dylan Halili",
							title: "OD Department Head/VP OD"
						},
						HTMLclass: 'light-gray',
						image: "../headshots/14-031.jpg",
						children: [
							{
								text:{
									name: "Heidi Salido",
									title: "OD Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/15-022.jpg"
							}
						]
					},
					{
						text:{
							name: "Robert Baluyot",
							title: "IT Department Head/ IT Director"
						},
						HTMLclass: 'light-gray',
						image: "../headshots/00-046.jpg",
						children: [
							{
								text:{
									name: "Oliver Del Rosario",
									title: "Infrastructure Jr. Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/07-079.jpg",
								children: [
									{
										text:{
											name: "James Rodney Parel",
											title: "IT Representative Manila"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/17-029.jpg",
										children: [
											{
												text:{
												name: "Byrone So",
												title: "IT Technical Support"
											},
											HTMLclass: 'light-gray',
											image: "../headshots/18-017.jpg"
											}
										]
									},
									{
										text:{
											name: "Johnny James Garces",
											title: "IT Coordinator Cebu"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/16-501.jpg"
									},
									{
										text:{
											name: "Richard Lacson",
											title: "IT Coordinator Clark"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/18-006.jpg",
										children: [
											{
												text:{
												name: "Kristan Canlas",
												title: "IT Technical Support"
											},
											HTMLclass: 'light-gray',
											image: "../headshots/face.jpg",
											}
										]
									}
								]
							},
							{
								text:{
									name: "Floi Neri",
									title: "Software Development Manager"
								},
								HTMLclass: 'light-gray',
								image: "../headshots/16-024.jpg",
								children: [
									{
										text:{
											name: "Vacant",
											title: "Business Analyst"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/face.jpg"
									},
									{
										text:{
											name: "Vacant",
											title: "Software Developer"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/face.jpg"
									},
									{
										text:{
											name: "Laurince Portacio",
											title: "Software Developer"
										},
										HTMLclass: 'light-gray',
										image: "../headshots/15-029.jpg"
									}
								]
							}
						]
					}
				]
			}
		]
	}
};