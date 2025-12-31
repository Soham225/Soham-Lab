import prisma from "@/lib/db";

type Params = Promise<{ slug: string }>;

export default async function ViewPDF({ params }: { params: Params }) {
  const { slug } = await params;

  const fileData = await prisma.labFileModel.findUnique({
    where: {
      id: slug,
    },
    select: {
      id: true,
      file: true,
    },
  });

  return (
    <div>
      <iframe
        key={fileData?.id}
        src={fileData?.file}
        height="600px"
        width="100%"
      />
    </div>
  );
}
