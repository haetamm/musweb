'use client';

import React from 'react';
import { playlistNav } from '@/utils/links';
import SubNavLayout from '@/components/layout/SubNavLayout';
import { isActiveSubNav } from '@/utils/helper';

const PlaylistLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <SubNavLayout nav={playlistNav} isActive={isActiveSubNav}>
        {children}
      </SubNavLayout>
    </>
  );
};

export default PlaylistLayout;
