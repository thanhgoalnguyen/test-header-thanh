<script setup lang="ts">
import { listMenu } from "~/mock/header";

type Money = {
	value: number;
	icon: string;
};

type DataProps = {
	name: string;
	link: string;
	avatar: string;
	noti: number;
	email: number;
	level: number;
	money: Money;
	listMoney: Money[];
};
const props = defineProps<{
	data: DataProps;
}>();

const showMoney = ref(false);

const handleShowMoney = () => {
	showMoney.value = !showMoney.value;
};

const handleShowMoneyOutside = () => {
	showMoney.value = false;
};
</script>

<template>
	<div
		class="relative z-[1] w-[50.4%] h-full"
		v-click-outside="handleShowMoneyOutside"
	>
		<button
			class="w-full h-full p-[1px] border border-dark-200 rounded-full"
			@click="handleShowMoney"
		>
			<MoneyHeader :data="data" isPlus></MoneyHeader>
		</button>
		<div
			v-show="showMoney"
			class="absolute top-0 left-0 flex flex-col gap-1 w-[157px] h-[200px] p-[1px] bg-neutral-300 rounded-[18px] border border-dark-300 backdrop-blur-[50px] shadow-custom"
		>
			<button @click="handleShowMoney" class="w-full h-[34px] px-2">
				<MoneyHeader :data="data"></MoneyHeader>
			</button>
			<button
				v-for="item in data?.listMoney"
				@click="handleShowMoney"
				class="flex items-center gap-[5px] w-full h-[34px] px-[10px] bg-dark-400 rounded-full"
			>
				<img :src="item?.icon" alt="Company Logo" class="w-6 h-6" />
				<p class="text-[16px] leading-[19px] text-white">{{ item?.value }}</p>
			</button>
			<button
				@click="handleShowMoney"
				class="flex items-center gap-[5px] py-1 px-[10px] mx-auto"
			>
				<img
					src="/icon/small-plus.svg"
					alt="Company Logo"
					class="w-[14px] h-[14px]"
				/>
				<p class="text-[12px] leading-[14px] text-white">Nạp thêm</p>
			</button>
		</div>
	</div>
</template>
