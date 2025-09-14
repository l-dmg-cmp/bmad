import React from 'react';
import { Referral } from '../../types/referral';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './../atoms/Table';

interface ReferralTableProps {
  referrals: Referral[];
}

const ReferralTable: React.FC<ReferralTableProps> = ({ referrals }) => {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Referrer</TableHead>
          <TableHead>Referred</TableHead>
          <TableHead>Date</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {referrals.map((referral) => (
          <TableRow key={referral.id}>
            <TableCell>{referral.referrer.username}</TableCell>
            <TableCell>{referral.referred.username}</TableCell>
            <TableCell>{new Date(referral.createdAt).toLocaleDateString()}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};

export default ReferralTable;