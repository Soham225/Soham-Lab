import prisma from "@/lib/db";
import pdfImage from "@/public/pdf.png";

import { RequireUser } from "@/utils/requireUser";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import Image from "next/image";
import { buttonVariants } from "../ui/button";
import { FormatRelativeTime } from "@/utils/formatTime";

import Link from "next/link";

export async function HistoryComponent() {
  const user = await RequireUser();
  const userFile = await prisma.labFileModel.findMany({
    where: {
      userKindeId: user.id as string,
    },
    select: {
      id: true,
      file: true,
      createdAt: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <Card className="space-y-4">
      <CardHeader>
        <CardTitle className="text-2xl font-bold">
          Your Upload History
        </CardTitle>
        <CardDescription className="font-semibold ">
          Find all the files you have uploaded
        </CardDescription>
      </CardHeader>
      <CardContent>
        {userFile.length === 0 ? (
          <div>
            <h1 className="text-3xl font-bold">No Files Found</h1>
            <h2 className="text-2xl font-semibold">
              please upload a file to get the result
            </h2>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>File</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userFile.map((file) => (
                <TableRow key={file.id}>
                  <TableCell>{FormatRelativeTime(file.createdAt)}</TableCell>
                  <TableCell>
                    <Image
                      src={pdfImage}
                      alt="pdf image"
                      height={30}
                      width={30}
                    />
                  </TableCell>
                  <TableCell>
                    <Link
                      className={buttonVariants()}
                      href={`/viewUploadedPdf/${file.id}`}
                    >
                      View
                    </Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
}
