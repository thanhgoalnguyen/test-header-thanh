<script setup lang="ts">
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
</script>

<template>
	<div class="flex flex-col items-center h-full pt-[1px] px-[5px]">
		<p class="text-[10px] leading-[12px] text-dark-100">
			Xin chào, {{ data?.name }}
		</p>
		<div
			class="relative z-[1] flex items-center gap-[1px] w-full h-10 p-[2px] bg-dark-gradient rounded-full"
		>
			<Money :data="data"></Money>
			<div class="grid grid-cols-3 gap-[2px] w-[33.6%]">
				<NuxtLink
					to="/"
					class="relative flex justify-center items-center p-1 aspect-square"
				>
					<img src="/icon/noti.svg" alt="Company Logo" class="w-full h-full" />
					<div
						class="absolute top-0 right-0 flex justify-center items-center w-[14px] h-[14px] bg-red-gradient rounded-full"
					>
						<p class="text-[8px] leading-[10px] text-yellow-100 font-bold">
							{{ data?.noti }}
						</p>
					</div>
				</NuxtLink>
				<NuxtLink
					to="/"
					class="relative flex justify-center items-center p-1 aspect-square"
				>
					<img src="/icon/email.svg" alt="Company Logo" class="w-full h-full" />
					<div
						class="absolute top-0 right-0 flex justify-center items-center w-[14px] h-[14px] bg-red-gradient rounded-full"
					>
						<p class="text-[8px] leading-[10px] text-yellow-100 font-bold">
							{{ data?.email }}
						</p>
					</div>
				</NuxtLink>
				<NuxtLink
					to="/"
					class="relative flex justify-center items-center p-1 aspect-square"
				>
					<img src="/icon/email.svg" alt="Company Logo" class="w-full h-full" />
				</NuxtLink>
			</div>
			<Menu :data="data"></Menu>
		</div>
	</div>
</template>
