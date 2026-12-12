import nunjucks from 'nunjucks';
import {  convertToHindiDate } from './common.js';

const hindiNumberFormatter = new Intl.NumberFormat('hi-IN', { numberingSystem: 'deva', useGrouping: false })
const greenTextRegex = /^&gt;(?!&gt;)(.*?)$/gm
const replyLinkRegex = /&gt;&gt;([\u0966-\u096F]+)/gm
// const urlRegex = /(https?:\/\/\S+)/iugm;
		// let regex = /^>(?!>)(.*?)$/gm
		// let regexTwo = />>(\d+)/gm
const hindidigitregex = /[०-९]/g

export function configNunjucks(app) {
	const nunjucksEnv = nunjucks.configure("views", {
		autoescape: true,
		express: app,
		noCache: process.env.NODE_ENV == "production" ? false : true
	});

	//filter for getting indian date
	nunjucksEnv.addFilter('indianDate', convertToHindiDate)

	nunjucksEnv.addFilter('greenText', (str) => {
		// if(!str.includes('&gt;')) return str;
		return str
			.replace(greenTextRegex, "<span class='greenText'>&gt;$1</span>")
			.replace(replyLinkRegex, (match, num) => {
				const englishNumber = num.replace(hindidigitregex, d =>
					'०१२३४५६७८९'.indexOf(d)
				);

				return `<span><a class='replyLink inpostLink' data-post-hindi-id=${num} data-post-id='${englishNumber}' href='#${englishNumber}'>&gt;&gt;${num}</a></span>`
			})
		// .replace(urlRegex, "<a href='$1'>लिंक</a>")
		
	})
	
	nunjucksEnv.addFilter('hindinumber', (num) => {
		return hindiNumberFormatter.format(num);
	})


	nunjucksEnv.addFilter('safeFileName', (name) => {
		return encodeURIComponent(name)
	})


}