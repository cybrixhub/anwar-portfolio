import { ActionForm, Chips, Choice, F } from "./form";
import { Panel } from "./ui";
import { employmentTypes, jobCategories } from "@/data/brokerJobs";
import { savePost } from "@/lib/club/actions/company";
import { brnOptions, type Post } from "@/lib/club/types";
import type { FormOptions } from "@/lib/server/data";

export function PostForm({ post, options, needsReview }: { post?: Post; options: FormOptions; needsReview: boolean }) {
  return (
    <ActionForm
      action={savePost}
      submit={post ? "Save changes" : needsReview ? "Send for review" : "Publish post"}
      className="mt-8 space-y-6"
    >
      {post && <input type="hidden" name="id" value={post.id} />}
      <Panel title="The role">
        <div className="grid gap-5 sm:grid-cols-2">
          <F name="title" label="Role title" defaultValue={post?.title} placeholder="Off-plan sales broker" className="sm:col-span-2" />
          <F name="category" label="Speciality" defaultValue={post?.category} options={jobCategories.map((c) => ({ value: c.id, label: c.label }))} choose="Choose one" />
          <F name="experience" label="Experience" defaultValue={post?.experience} options={options.experienceLevels} choose="Choose one" />
          <F name="type" label="Employment" defaultValue={post?.type ?? employmentTypes[0]} options={employmentTypes} />
          <F name="brn" label="Licence" defaultValue={post?.brn ?? brnOptions[0]} options={brnOptions} />
          <F name="package" label="Package" hint="For example “Basic plus commission”." defaultValue={post?.package ?? "Commission-based"} />
          <F name="openings" label="Openings (optional)" type="number" min={1} max={500} defaultValue={post?.openings} />
          <F name="languages" label="Languages" hint="Separate with commas." defaultValue={post?.languages.join(", ")} className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <Chips name="areas" label="Areas" options={[...options.areas, "Dubai-wide"]} selected={post?.areas ?? []} />
          </div>
        </div>
      </Panel>
      <Panel title="Description">
        <div className="space-y-5">
          <F name="summary" label="Summary" rows={3} maxLength={600} defaultValue={post?.summary} />
          <F name="responsibilities" label="Responsibilities" hint="One per line." rows={5} defaultValue={post?.responsibilities.join("\n")} />
          <F name="requirements" label="Requirements" hint="One per line." rows={5} defaultValue={post?.requirements.join("\n")} />
        </div>
      </Panel>
      <Panel title="Who sees it">
        <Choice
          name="audience"
          selected={post?.audience ?? "public"}
          options={[
            { value: "public", label: "Website and members", body: "Listed on the public opportunities page. Only approved members can apply." },
            { value: "members", label: "Members only", body: "A private opportunity. Visible to approved members after they sign in." },
          ]}
        />
      </Panel>
    </ActionForm>
  );
}
