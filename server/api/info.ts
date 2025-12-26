export default defineEventHandler(async (event) => {
	const user = {
		name: "NguyenVanDen",
		avatar: "/icon/avatar.svg",
		noti: 10,
		email: 2,
		level: 20,
		money: {
			value: '1000',
			icon: "/icon/money-1000.svg",
		},
		listMoney: [
			{
				value: '20.000',
				icon: "/icon/money-20000-1.svg"
			},
			{
				value: '20.000',
				icon: "/icon/money-20000-2.svg"
			},
		]
	}

	return { user }
})