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
	isPlus?: boolean;
}>();
</script>

<template>
	<div
		class="grid grid-cols-[20fr_69fr_22fr] items-center gap-2 w-full h-full px-[5px] bg-white-gradient rounded-full"
	>
		<img :src="data?.money?.icon" alt="Company Logo" class="aspect-square" />
		<p class="text-[16px] leading-[19px] text-dark-100 font-bold text-left">
			{{ data?.money?.value ?? 0 }}
		</p>
		<img
			:src="isPlus ? '/icon/big-plus.svg' : '/icon/minus.svg'"
			alt="Company Logo"
			class="aspect-square"
		/>
	</div>
</template>
