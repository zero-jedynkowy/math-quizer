<script setup lang="js">
    const model = defineModel({
        default: () => ({
            operation: 'addition',
            min: 0,
            max: 100,
            numberOfExercises: 10,
            maxTime: 60,
            numbersPerExercise: 2
        })
    });

    const checkSettings = () => 
    {
        if (model.min >= model.max) 
        {
            alert('Min value must be less than Max value.');
            return false;
        }
        if (model.numberOfExercises < 1 || model.numberOfExercises > 100) 
        {
            alert('Number of exercises must be between 1 and 100.');
            return false;
        }
        if (model.maxTime < 0) 
        {
            alert('Max time must be a positive number.');
            return false;
        }
        if (model.numbersPerExercise < 1 || model.numbersPerExercise > 10) 
        {
            alert('Numbers per exercise must be between 1 and 10.');
            return false;
        }
        return true;
    }

    const startQuiz = (e) => 
    {
        if (checkSettings()) 
        {
            console.log('Starting quiz with settings:', model);
        }
    }

    const resetSettings = (e) => 
    {
        model.operation = 'addition';
        model.min = 0;
        model.max = 100;
        model.numberOfExercises = 10;
        model.maxTime = 60;
        model.numbersPerExercise = 2;
    }
</script>


<template>
    <onyks-header underline size="l">Settings</onyks-header>
    <onyks-container type="stack" gap="m">
        <onyks-container type="grid" cols="2" mobile-breakpoint="500" gap="m">
            <onyks-container gap="m">
                <onyks-header>Mode</onyks-header>
                <onyks-select v-model="model.operation" name="Operation" required class="select">
                    <onyks-select-option value="addition">Addition</onyks-select-option>
                    <onyks-select-option value="subtraction">Subtraction</onyks-select-option>
                    <onyks-select-option value="multiplication">Multiplication</onyks-select-option>
                    <onyks-select-option value="division">Division</onyks-select-option>
                </onyks-select>
            </onyks-container>

            <onyks-container gap="m" type="stack">
                <onyks-header>Min</onyks-header>
                <onyks-textfield v-model="model.min" class="textfield" type="number" min="0"></ONYKS-TEXTFIELD>
                <onyks-header>Max</onyks-header>
                <onyks-textfield v-model="model.max" class="textfield" type="number" max="100"></onyks-textfield>
                <onyks-header>Number of Exercises</onyks-header>
                <onyks-textfield v-model="model.numberOfExercises" class="textfield" type="number" min="1" max="100"></onyks-textfield>
            </onyks-container>
            <onyks-container type="stack" gap="m">
                <onyks-header>Max. time (in seconds)</onyks-header>
                <onyks-textfield help="For each example" v-model="model.maxTime" class="textfield" type="number" min="0"></onyks-textfield>
            </onyks-container>
            <onyks-container type="stack" gap="m">
                <onyks-header>Numbers for each exercise</onyks-header>
                <onyks-textfield v-model="model.numbersPerExercise" class="textfield" type="number" min="1" max="10"></onyks-textfield>
            </onyks-container>
        </onyks-container>
        <onyks-container gap="m" type="group" justify="end">
            <onyks-button type="reset" class="btn" variant="outline" @click="resetSettings">Reset</onyks-button>
            <onyks-button type="submit" class="btn" background="green" variant="outline" @click="startQuiz">Start</onyks-button>
        </onyks-container>
    </onyks-container>
</template>

<style lang="css" scoped>
    .textfield 
    {
        width: 100%;
    }

    .btn
    {
        min-width: 100px;
    }

    .select
    {
        height: 100%;
    }
</style>    