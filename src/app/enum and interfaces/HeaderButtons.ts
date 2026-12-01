export interface HeaderButton {
  key: string;
  route: string;
  icon: string;
  dropDown: boolean;
  sectionId?: string;
  dropDownItems?: {
    label: string;
    route: string;
  }[];
}

export const HEADER_BUTTONS: HeaderButton[] = [
  { icon: 'home', key: 'HOME', route: '/home', sectionId: 'header', dropDown: false },
  { icon: 'bag', key: 'How it works', route: '', sectionId: 'howItWorks', dropDown: false },
  { icon: '', key: 'Pricing', route: '', sectionId: 'pricing', dropDown: false },
  { icon: '', key: 'Recipes', route: '/recipes', dropDown: false },
  { icon: '', key: 'Smart Swap', route: '/', dropDown: false },

  // { icon: '', key: 'Shop', route: '/shop', dropDown: false },


  // { 
  //   icon: 'information-circle', 
  //   key: 'CONTACT US', 
  //   route: '/', 
  //   dropDown: true,
  //   dropDownItems: [
  //     { label: '', route: '/' }, // label translate key + nav route
  //     { label: '', route: '/' },
  //     { label: '', route: '/' }
  //   ]
  // }
];