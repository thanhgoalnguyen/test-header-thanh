<script setup lang="ts">
import { listNav1, listNav2 } from "~/mock/header";

const { data } = await useFetch("/api/info", {
	server: true,
	lazy: false,
	key: "info",
});

const isLoggedIn = ref(false);
const headerData = ref(data);

console.log(headerData.value);

function handleLogin() {
	isLoggedIn.value = true;
}
</script>

<template>
	<header
		class="header-container grid grid-cols-2 w-full h-[81px] bg-header-gradient md:grid-cols-[488fr_1432fr] lg:h-[110px]"
	>
		<!-- <p>{{ new Date().toISOString() }}</p> -->
		<div
			class="flex justify-center items-center h-full px-[41px] bg-dark-100 rounded-tr-[40px] lg:justify-end lg:px-[10px] lg:bg-black lg:rounded-tr-[60px]"
		>
			<img
				src="/icon/logo.svg"
				alt="Company Logo"
				class="w-full max-w-[113px] aspect-[113/48] lg:max-w-[269px] lg:aspect-[269/110]"
			/>
		</div>
		<div class="relative h-full">
			<div class="w-full h-1/2 pr-[10px] lg:h-[60px]">
				<div
					class="hidden grid-cols-[888fr_294fr] w-full max-w-[1182px] h-full lg:grid"
				>
					<div class="flex justify-between items-center h-full pr-[10px]">
						<template v-for="item in listNav1" :key="item.id">
							<NuxtLink
								v-if="item?.link"
								class="flex items-center h-10 px-[10px]"
								:to="item?.link"
							>
								<p
									class="text-[12px] leading-[14px] uppercase xl:text-[16px] xl:leading-[19px]"
								>
									{{ item?.label }}
								</p>
							</NuxtLink>
							<NavDropdown v-else :data="item" />
						</template>
					</div>
					<Auth v-if="!isLoggedIn" @login="handleLogin" />
					<Info v-else :data="headerData?.user" />
				</div>
			</div>
			<div class="w-full h-1/2 pr-[10px] bg-dark-100 lg:h-[50px] lg:bg-black">
				<div
					class="hidden grid-cols-[888fr_294fr] w-full max-w-[1182px] h-full lg:grid"
				>
					<div class="flex justify-between items-start h-full bg-black">
						<NuxtLink
							v-for="item in listNav2"
							:key="item?.id"
							to="/"
							class="flex items-center gap-[5px] h-10 px-[10px]"
						>
							<img
								:src="item?.icon"
								alt="Company Logo"
								class="w-5 h-5 2xl:w-[30px] 2xl:h-[30px]"
							/>
							<p
								class="text-[12px] leading-[14px] bg-gold-text bg-clip-text text-transparent xl:text-[16px] xl:leading-[19px]"
							>
								{{ item?.label }}
							</p>
						</NuxtLink>
					</div>
					<div class="flex justify-between items-center h-full px-[5px]">
						<Language />
						<Switch />
					</div>
				</div>
			</div>
			<div class="absolute top-0 right-[10px] w-max h-full lg:hidden">
				<div class="flex justify-end items-center gap-[10px] h-1/2">
					<img
						src="/icon/vina.svg"
						alt="Company Logo"
						class="w-full max-w-[38px] aspect-square"
					/>
					<img
						src="/icon/menu.svg"
						alt="Company Logo"
						class="w-full max-w-[35px] aspect-square"
					/>
				</div>
				<div class="flex items-center gap-[10px] h-1/2">
					<img
						src="/icon/soccer.svg"
						alt="soccer"
						class="w-full max-w-[36px] aspect-square"
					/>
					<img src="/icon/basketball.svg" alt="basketball" class="w-9 h-9" />
					<img src="/icon/gamepad.svg" alt="controller" class="w-9 h-9" />
					<Switch />
				</div>
			</div>
		</div>
	</header>
</template>
