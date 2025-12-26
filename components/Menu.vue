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

const showMenu = ref(false);

const handleShowMenu = () => {
	showMenu.value = !showMenu.value;
};

const handleShowMenuOutside = () => {
	showMenu.value = false;
};
</script>

<template>
	<div
		v-click-outside="handleShowMenuOutside"
		class="absolute top-1/2 right-0 -translate-y-1/2 w-[17.61%] max-h-[50px] aspect-square"
	>
		<button @click="handleShowMenu" class="absolute top-0 left-0 w-full h-full">
			<img
				:src="data?.avatar"
				alt="Company Logo"
				class="relative z-0 w-full h-full"
			/>
			<div
				class="absolute bottom-0 right-0 z-[1] flex justify-center items-center w-[38%] aspect-square"
			>
				<img
					src="/icon/level.svg"
					alt="Company Logo"
					class="absolute top-0 left-0 z-0 w-full h-full"
				/>
				<p
					class="relative z-[1] text-[10px] font-bold bg-gold-text-2 bg-clip-text text-transparent"
				>
					{{ data?.level }}
				</p>
			</div>
		</button>
		<div
			v-show="showMenu"
			class="absolute top-full right-[3px] translate-y-[-3px] flex flex-col gap-1 w-[279px] p-[1px] bg-neutral-200 rounded-[20px] border border-dark-200 backdrop-blur-[60px]"
		>
			<div
				v-for="item in listMenu"
				@click="handleShowMenu"
				:class="[
					'flex items-center gap-6 w-full h-10 pl-[23px] rounded-full cursor-pointer border',
					item?.active
						? 'bg-dark-gradient border-dark-100'
						: 'bg-neutral-300 border-neutral-100',
				]"
			>
				<img :src="item?.icon" alt="Company Logo" class="w-6 h-6" />
				<p
					:class="[
						'text-[16px] leading-[19px] uppercase',
						item?.active ? 'text-yellow-200 font-bold' : 'text-dark-100',
					]"
				>
					{{ item?.label }}
				</p>
			</div>
		</div>
	</div>
</template>
