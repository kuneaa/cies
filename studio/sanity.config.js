import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
const field=(name,title,type,extra={})=>({name,title,type,...extra});
const required=Rule=>Rule.required();
const title=()=>field('title','名称・タイトル','string',{validation:required});
const image=()=>field('image','写真・告知画像','image',{options:{hotspot:true}});
const desc=()=>field('description','説明','text');
const doc=(name,title,fields)=>({name,title,type:'document',fields});
const types=[
doc('menuSettings','既存メニューの編集',[title(),field('cafeTitle','ランチ名称','string'),field('cafePrice','ランチ料金','string'),field('cafeItems','ランチ内容（1行1項目）','text'),field('cafeNote','ランチ備考','text'),field('barTitle','バー名称','string'),field('barPrice','バー料金・時間','string'),field('barItems','ドリンク内容（1行1項目）','text'),field('barNote','バー備考','text')]),
doc('menuItem','メニュー',[title(),field('category','区分','string',{options:{list:[{title:'カフェ',value:'cafe'},{title:'バー',value:'bar'}]},validation:required}),field('price','価格・料金表示','string'),desc(),image(),field('order','表示順','number')]),
doc('event','イベント',[title(),field('date','開催日時','datetime',{validation:required}),field('performers','出演者','string'),field('price','料金','string'),desc(),image()]),
doc('notice','お知らせ',[title(),field('date','掲載日','date'),desc()]),
doc('storeInfo','店舗情報',[title(),field('hours','営業時間','text'),field('holidays','定休日','string')])
];
export default defineConfig({name:'cies',title:'cies 店舗管理',projectId:'r16a10ne',dataset:'production',basePath:'/admin',plugins:[structureTool()],schema:{types}});
