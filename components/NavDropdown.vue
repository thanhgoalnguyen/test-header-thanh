<script setup lang="ts">
type NavItem = {
	label: string;
	link: string;
	icon: string;
};
type DataProps = {
	label: string;
	list?: NavItem[];
	id: number;
	link?: string;
};

const props = defineProps<{
	data: DataProps;
}>();
</script>

<template>
	<div class="group relative flex items-center h-10 px-[10px] cursor-pointer">
		<p
			class="text-[12px] leading-[14px] uppercase xl:text-[16px] xl:leading-[19px]"
		>
			{{ data?.label }}
		</p>
		<div
			class="absolute top-[-2px] left-1/2 -translate-x-1/2 hidden flex-col gap-1 w-[146px] p-[1px] bg-neutral-200 backdrop-blur-[60px] rounded-[20px] border border-dark-200 group-hover:flex"
		>
			<div
				class="flex justify-center items-center w-full h-10 bg-dark-gradient rounded-full border border-dark-100"
			>
				<p
					class="text-[16px] leading-[19px] font-bold bg-gold-text-2 bg-clip-text text-transparent uppercase"
				>
					{{ data?.label }}
				</p>
			</div>
			<NuxtLink
				class="flex items-center gap-[5px] w-full h-10 py-1 px-[9px] bg-neutral-300 rounded-full border border-neutral-100"
				v-for="navItem in data?.list"
				:to="navItem?.link"
			>
				<img
					:src="navItem?.icon"
					alt="Company Logo"
					class="w-[30px] h-[30px]"
				/>
				<p class="text-[16px] leading-[19px] text-dark-100 uppercase">
					{{ navItem?.label }}
				</p>
			</NuxtLink>
		</div>
	</div>
</template>
