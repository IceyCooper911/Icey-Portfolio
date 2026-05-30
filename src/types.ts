export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  behanceUrl: string;
  tags: string[];
}

export interface Skill {
  id: string;
  title: string;
  description: string;
  iconName: string;
  accentColor: string;
}

export interface NavItem {
  label: string;
  href: string;
}
