<script setup lang="js">
    const emit = defineEmits(['ready', 'error']);

    const model = defineModel(
    {
        default: () => ({
            operation: 'addition',
            min: 0,
            max: 100,
            numberOfExercises: 10,
            maxTime: 60,
            numbersPerExercise: 2,
            floatingPointMode: false
        })
    });

    const checkSettings = () => 
    {
        if (model.value.min >= model.value.max) 
        {
            emit('error', 'Min value must be less than Max value.');
            return false;
        }
        if (model.value.numberOfExercises < 1 || model.value.numberOfExercises > 100) 
        {
            emit('error', 'Number of exercises must be between 1 and 100.');
            return false;
        }
        if (model.value.maxTime < 10 || model.value.maxTime > 300) 
        {
            emit('error', 'Max time must be between 10 and 300 seconds.');
            return false;
        }
        if (model.value.numbersPerExercise < 2 || model.value.numbersPerExercise > 10) 
        {
            emit('error', 'Numbers per exercise must be between 2 and 10.');
            return false;
        }
        return true;
    }

    const startQuiz = (e) => 
    {
        if (checkSettings()) 
        {
            emit('ready');
        }
    }

    const resetSettings = (e) => 
    {
        model.value.operation = 'addition';
        model.value.min = 0;
        model.value.max = 100;
        model.value.numberOfExercises = 10;
        model.value.maxTime = 60;
        model.value.numbersPerExercise = 2;
        model.value.floatingPointMode = false;
    }
</script>


<template>
    <onyks-container type="stack" gap="m">
        <onyks-header underline size="l">Settings</onyks-header>
        <onyks-container type="grid" cols="2" mobile-breakpoint="500" gap="m">
            <onyks-container gap="m">
                <onyks-header>Mode</onyks-header>
                <onyks-select @change="model.operation = $event.target.value" name="Operation" required class="select">
                    <onyks-select-option value="addition">Addition</onyks-select-option>
                    <onyks-select-option value="subtraction">Subtraction</onyks-select-option>
                    <onyks-select-option value="multiplication">Multiplication</onyks-select-option>
                    <onyks-select-option value="division">Division</onyks-select-option>
                </onyks-select>
            </onyks-container>

            <onyks-container gap="m" type="stack">
                <onyks-header>Min</onyks-header>
                <onyks-textfield step="0.01" v-model="model.min" class="textfield" type="number" @input="model.min > model.max ? model.max = model.min : null"></ONYKS-TEXTFIELD>
                <onyks-header>Max</onyks-header>
                <onyks-textfield step="0.01" v-model="model.max" class="textfield" type="number"></onyks-textfield>
                <onyks-header>Number of Exercises</onyks-header>
                <onyks-textfield v-model="model.numberOfExercises" class="textfield" type="number" min="1" max="100"></onyks-textfield>
            </onyks-container>
            <onyks-container type="stack" gap="m">
                <onyks-header>Max. time (in seconds)</onyks-header>
                <onyks-textfield help="For each example" v-model="model.maxTime" class="textfield" type="number" min="10" max="300"></onyks-textfield>
            </onyks-container>
            <onyks-container type="stack" gap="m">
                <onyks-header>Numbers for each exercise</onyks-header>
                <onyks-textfield v-model="model.numbersPerExercise" class="textfield" type="number" min="2" max="10"></onyks-textfield>
            </onyks-container>
            <onyks-checkbox :checked="model.floatingPointMode" @change="model.floatingPointMode = $event.target.checked">Floating Point Mode</onyks-checkbox>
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

    .select
    {
        height: 100%;
    }
</style>    