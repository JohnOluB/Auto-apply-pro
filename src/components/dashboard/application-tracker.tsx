"use client";

import type { Application } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { CheckCircle, Clock, FileText, Send } from "lucide-react";

const statusStyles: { [key: string]: { icon: React.ElementType, badgeClass: string } } = {
  Applied: { icon: Send, badgeClass: "bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300" },
  'Under Review': { icon: Clock, badgeClass: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300" },
  Interview: { icon: CheckCircle, badgeClass: "bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300" },
  Rejected: { icon: CheckCircle, badgeClass: "bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300" },
  Offer: { icon: CheckCircle, badgeClass: "bg-purple-100 text-purple-800 dark:bg-purple-900/50 dark:text-purple-300" },
};


export default function ApplicationTracker({
  applications,
}: {
  applications: Application[];
}) {
  return (
    <div className="rounded-xl border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Company</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Date</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {applications.map((app) => {
            const statusInfo = statusStyles[app.status];
            const StatusIcon = statusInfo ? statusInfo.icon : FileText;
            
            return (
              <TableRow key={app.id}>
                <TableCell>
                  <div className="font-medium">{app.job.company}</div>
                </TableCell>
                <TableCell>{app.job.title}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={cn("border-0", statusInfo?.badgeClass)}>
                    <StatusIcon className="mr-1 h-3 w-3" />
                    {app.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  {new Date(app.submittedAt).toLocaleDateString()}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
