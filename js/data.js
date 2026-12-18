/* Demo state for Ember & Grain. Replace with API calls: each top-level key maps to a resource. */
(function(){
const c=(id,name,phone,email,seg,visits,spend,points,rating,last,mkt,bday)=>({id,name,phone,email,seg,visits,spend,points,rating,last,mkt,bday,reviews:rating?1:0});
window.DL={
  today:'Wednesday, 16 December',
  seed:()=>({
    venue:{name:'Ember & Grain',area:'Kololo, Kampala',color:'#A8432A',logo:'',welcomeBanners:['assets/carousel/welcome-promo-1.jpg','assets/carousel/welcome-promo-2.jpg','assets/carousel/offer.jpg'],google:'Ember & Grain, Kololo',slug:'ember-grain',pointsPer:1000,welcome:50,birthday:'Free dessert and double points all birthday week',menu:[{name:'Drinks',items:[['Hibiscus cooler','Roselle, lime, ginger','UGX 12,000','assets/menu/hibiscus-cooler-user.jpg'],['Ginger spritz','Fresh ginger, lime, soda','UGX 18,000','assets/menu/ginger-spritz-user.jpg']]},{name:'Continental',items:[['Lake Victoria fish','Coconut, greens, roasted plantain','UGX 62,000','assets/menu/lake-victoria-fish-user.jpg'],['Market vegetables','Charred greens, peanut dressing','UGX 36,000','assets/menu/market-vegetables-user.jpg']]},{name:'Charcoal',items:[['Ember chicken','Smoked paprika, lemon, house slaw','UGX 48,000','assets/menu/ember-chicken-user.jpg'],['Short rib for two','Coffee rub, greens, jus','UGX 96,000','assets/menu/short-rib-user.jpg']]},{name:'Desserts',items:[['Passion fruit cheesecake','Vanilla cream, toasted seeds','UGX 28,000','assets/menu/passion-fruit-cheesecake-user.jpg']]}]},
    owner:'Grace',
    rewards:[
      {id:'r1',pts:100,name:'Hibiscus cooler',active:true,used:64},
      {id:'r2',pts:250,name:'Dessert of the day',active:true,used:41},
      {id:'r3',pts:500,name:'Starter board for two',active:true,used:17},
      {id:'r4',pts:1000,name:'Charcoal dinner for two',active:true,used:4}],
    customers:[
      c(1,'Amara Nakato','+256 772 410 228','amara.n@example.com','VIP',18,2140000,320,5,'Today',true,'14 Mar'),
      c(2,'Brian Okello','+256 701 558 903','brian.o@example.com','Regular',7,612000,180,4,'Yesterday',true,'2 Aug'),
      c(3,'Charity Atim','+256 783 220 417','charity.a@example.com','New',1,86000,136,5,'Today',true,'29 Dec'),
      c(4,'David Ssemakula','+256 756 901 332','david.s@example.com','At risk',9,940000,410,3,'52 days ago',true,'11 Jun'),
      c(5,'Esther Namubiru','+256 774 019 654','esther.n@example.com','VIP',24,3380000,760,5,'3 days ago',true,'21 Dec'),
      c(6,'Farouk Lubega','+256 702 667 145','farouk.l@example.com','Regular',5,455000,95,4,'8 days ago',false,'5 Jan'),
      c(7,'Gloria Achieng','+256 787 342 870','gloria.a@example.com','New',2,158000,208,0,'5 days ago',true,'18 Sep'),
      c(8,'Henry Mugisha','+256 750 128 466','henry.m@example.com','At risk',6,520000,240,2,'64 days ago',false,'30 Apr'),
      c(9,'Irene Kyomuhendo','+256 776 884 201','irene.k@example.com','Regular',11,1270000,515,5,'2 days ago',true,'9 Feb'),
      c(10,'Joseph Wanyama','+256 704 530 992','joseph.w@example.com','New',1,64000,114,4,'Yesterday',true,'25 Nov')],
    totals:{revenue:4860000,guests:38,repeat:41,issued:3940,rating:4.7,reviews:312},
    week:[['Thu',5120000],['Fri',7840000],['Sat',9260000],['Sun',6980000],['Mon',3410000],['Tue',4730000],['Wed',4860000]],
    activity:[
      ['g','Esther Namubiru redeemed Dessert of the day','12 minutes ago'],
      ['v','Charity Atim joined from table 7','26 minutes ago'],
      ['g','New 5-star rating from Amara Nakato','48 minutes ago'],
      ['v','Irene Kyomuhendo referred a friend','1 hour ago']],
    serviceRequests:[],
    feedback:[{name:'Henry Mugisha',stars:2,text:'Waited 35 minutes for mains and nobody told us why.',when:'Yesterday',done:false}],
    sent:[
      {name:'Friday charcoal night',seg:'Regular',channel:'WhatsApp',sent:214,opened:171,redeemed:38,revenue:3120000,when:'4 Dec'},
      {name:'We miss you',seg:'At risk',channel:'SMS',sent:96,opened:0,redeemed:11,revenue:890000,when:'27 Nov'},
      {name:'VIP tasting table',seg:'VIP',channel:'Email',sent:58,opened:41,redeemed:19,revenue:2460000,when:'20 Nov'}],
    scheduled:[],
    team:[['Grace Nantongo','grace@example.com','Owner'],['Peter Kato','peter@example.com','Manager'],['Sarah Aciro','sarah@example.com','Front of house']],
    integrations:{google:true,pos:false,email:true,sms:true,whatsapp:false},
    privacy:{doubleOpt:false,quiet:true,retention:'24 months'},
    guest:{first:'',joined:false,returning:false,points:0,visits:1,stars:0,consentMkt:false,redeemed:[],referrals:[['Daniel K.','Visited, you earned 100 points',3],['Mercy A.','Joined, waiting for first visit',2]]}
  })
};
})();
