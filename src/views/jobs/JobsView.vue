<template>
    <div>
        <h1>
            JobsPage
        </h1>
        <div v-for="job in jobview" :key="job.id">
            <h2>{{ job.title }}</h2>
        </div>
        
    </div>
  
</template>

<script>
export default {
    name: 'JobsView',
    data(){
        return{
            jobview: [
                {title : "Software Engineer",id :1,details:'loream'},
                {title : "Software Developer",id :2,details:'loream'},
                {title : "Vue Developer",id :3,details:'loream'}
            ]
        }
    }
}
</script>

<style>

</style>