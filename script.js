// script.js

import { DateTime } from 'https://cdn.skypack.dev/luxon'

       const age = datepicker('.calculateAge', {id: dob});

       const button = document.getElementById('calculateBtn')

       button.addEventListener('click', function(e){
        e.preventDefault()

        let age_men = document.querySelector('.calculateAge').value
        const result = document.getElementById('totalAge')

        if(!age_men){
            result.innerText = 'Enter Your DoB!.'
            return ;
        }
        let dateobj = DateTime.fromJSDate(new Date(age_men));

        if(!dateobj.isValid){
            result.innerText = 'Enter valid DoB!.'
            return ;
        }

        const now = DateTime.now()

        if(dateobj.year > now.year || dateobj.year == now.year && dateobj.month > now.month || dateobj.year == now.year && dateobj.month == now.month && dateobj.day > now.day ){
            result.innerText = 'Your DoB is not valid Please check again!.'
            return ;
        }

        const {years, months} = DateTime.now().diff(dateobj, ['years', 'months']).toObject();
        
        result.innerText = `you are ${Math.floor(years)} Year and  ${Math.floor(months)} month old.`;
       })
