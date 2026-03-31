const showbtn = document.querySelector('.show-btn')
const hidebtn = document.querySelector('.hide-btn')
const modalContainer = document.querySelector('.modal-container')

showbtn.addEventListener('click', () => {
	modalContainer.classList.remove('hide')
})
hidebtn.addEventListener('click', () => {
	modalContainer.classList.add('hide')
})
modalContainer.addEventListener('click', (e) => {
	if (e.target.className == "modal-container")
		modalContainer.classList.add('hide')
})
window.addEventListener('keydown', (e) => {
	if (e.key == "Escape")
		modalContainer.classList.add('hide')
})

// ============================================
const tbody = document.querySelector("tbody")
const user = [
	{
		username: "Admin",
		password: 12345,
		id: 1
	},
	{
		username: "Bekzod",
		password: 54321,
		id: 2
	}
]

const handleDelete = (id)=>{
	const filter = user.filter((item)=>item.id !=id)
	user.length=0
	user.push(...filter)
	render()
}

const render = () => {
	tbody.innerHTML = ""
	user.forEach((item, index) => {
		tbody.innerHTML += `
		<tr>
			<td>${index + 1}</td>
			<td>${item.username}</td>
			<td>${item.password}</td>
			<td><button onclick="handleDelete(${item.id})">Delete</button></td>
		</tr>
	`
	})
}



const myform = document.querySelector(".my-form")
myform.addEventListener("submit", (e) => {
	e.preventDefault()
	const username = myform.username.value
	const password1 = myform.password.value
	const password2 = myform.confirm.value
	if (password1 === password2) {
		const newUser = {
			username: username,
			password: password1,
			id: Math.floor(Math.random() * 1000)
		}
		user.push(newUser)
		render()
		myform.reset()
		modalContainer.classList.add('hide')
	}
	else {
		alert("Parol mos emas")
	}
})

render()