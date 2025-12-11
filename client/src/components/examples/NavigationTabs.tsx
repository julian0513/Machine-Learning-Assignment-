import NavigationTabs from '../NavigationTabs';
import { useState } from 'react';

export default function NavigationTabsExample() {
  const [tab, setTab] = useState('overview');
  return <NavigationTabs activeTab={tab} onTabChange={setTab} />;
}
