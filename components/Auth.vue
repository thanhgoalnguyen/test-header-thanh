<script setup lang="ts">
const emit = defineEmits<{
	(e: "login"): void;
}>();

function onLoginClicked() {
	emit("login");
}
</script>

<template>
	<div
		class="grid grid-cols-2 gap-[10px] items-center h-full px-[5px] text-[12px] leading-[14px] font-bold xl:text-[16px] xl:leading-[19px]"
	>
		<button
			class="bg-white-gradient aspect-[137/40] uppercase rounded-full border border-white"
		>
			<p class="bg-dark-gradient bg-clip-text text-transparent">đăng ký</p>
		</button>
		<button
			@click="onLoginClicked"
			class="bg-dark-gradient aspect-[137/40] uppercase rounded-full border border-dark-100"
		>
			<p class="bg-gold-text-2 bg-clip-text text-transparent">đăng nhập</p>
		</button>
	</div>
</template>
