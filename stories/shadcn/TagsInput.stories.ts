import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import { Hash, User, Mail, Code, Globe, Tag, X } from 'lucide-vue-next';
import TagsInput from '@/ui/tags-input/TagsInput.vue';
import TagsInputInput from '@/ui/tags-input/TagsInputInput.vue';
import TagsInputItem from '@/ui/tags-input/TagsInputItem.vue';
import TagsInputItemDelete from '@/ui/tags-input/TagsInputItemDelete.vue';
import TagsInputItemText from '@/ui/tags-input/TagsInputItemText.vue';
import Button from '@/ui/button/Button.vue';
import Label from '@/ui/label/Label.vue';
import Card from '@/ui/card/Card.vue';
import CardContent from '@/ui/card/CardContent.vue';
import CardDescription from '@/ui/card/CardDescription.vue';
import CardHeader from '@/ui/card/CardHeader.vue';
import CardTitle from '@/ui/card/CardTitle.vue';

const meta: Meta<typeof TagsInput> = {
  title: 'Shadcn/TagsInput',
  component: TagsInput,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component:
          'A styled tags input component for adding and removing tags with keyboard navigation and accessibility.',
      },
    },
  },
  argTypes: {
    modelValue: {
      control: 'object',
      description: 'Array of selected tags',
    },
    placeholder: {
      control: 'text',
      description: 'Placeholder text for the input',
    },
    disabled: {
      control: 'boolean',
      description: 'Whether the input is disabled',
    },
    delimiter: {
      control: 'text',
      description: 'Character(s) that trigger tag creation',
    },
    max: {
      control: 'number',
      description: 'Maximum number of tags allowed',
    },
  },
  args: {
    modelValue: [],
    placeholder: 'Add tags...',
    disabled: false,
    delimiter: ',',
  },
};

export default meta;
type Story = StoryObj<typeof TagsInput>;

export const Default: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
    },
    setup() {
      const tags = ref(['Vue', 'TypeScript', 'Storybook']);
      return { args, tags };
    },
    template: `
      <div class="w-80">
        <TagsInput v-bind="args" v-model="tags">
          <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
            <TagsInputItemText>{{ tag }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Add tags..." />
        </TagsInput>
        
        <div class="mt-4 text-sm text-muted-foreground">
          Current tags: {{ tags.join(', ') || 'None' }}
        </div>
      </div>
    `,
  }),
};

export const Skills: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
      Code,
    },
    setup() {
      const skills = ref(['JavaScript', 'React', 'Node.js', 'Python']);
      return { args, skills, Code };
    },
    template: `
      <div class="w-96 space-y-3">
        <Label for="skills-input" class="flex items-center gap-2">
          <Code class="h-4 w-4" />
          Technical Skills
        </Label>
        <TagsInput id="skills-input" v-bind="args" v-model="skills" class="min-h-10">
          <TagsInputItem v-for="skill in skills" :key="skill" :value="skill" class="bg-blue-100 text-blue-800">
            <TagsInputItemText>{{ skill }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Add a skill (press Enter or comma)" />
        </TagsInput>
        
        <div class="text-sm text-muted-foreground">
          <div class="font-medium">Skills ({{ skills.length }}):</div>
          <div class="flex flex-wrap gap-1 mt-1">
            <span v-for="skill in skills" :key="skill" class="px-2 py-1 bg-muted rounded text-xs">
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    `,
  }),
};

export const BlogTags: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
      Hash,
    },
    setup() {
      const tags = ref(['web-development', 'javascript', 'tutorial']);
      const popularTags = ['react', 'vue', 'angular', 'nodejs', 'typescript', 'css', 'html'];

      const addTag = (tag: string) => {
        if (!tags.value.includes(tag)) {
          tags.value.push(tag);
        }
      };

      return { args, tags, popularTags, addTag, Hash };
    },
    template: `
      <div class="w-96 space-y-4">
        <Label for="blog-tags" class="flex items-center gap-2">
          <Hash class="h-4 w-4" />
          Blog Post Tags
        </Label>
        <TagsInput id="blog-tags" v-bind="args" v-model="tags" class="min-h-10">
          <TagsInputItem v-for="tag in tags" :key="tag" :value="tag" class="bg-green-100 text-green-800">
            <TagsInputItemText>#{{ tag }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Add tags (press Enter)" />
        </TagsInput>
        
        <div class="space-y-2">
          <div class="text-sm font-medium">Popular tags:</div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="tag in popularTags"
              :key="tag"
              @click="addTag(tag)"
              :disabled="tags.includes(tag)"
              class="px-2 py-1 text-xs border rounded hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              #{{ tag }}
            </button>
          </div>
        </div>
        
        <div class="text-sm text-muted-foreground">
          Selected: {{ tags.map(tag => '#' + tag).join(', ') || 'None' }}
        </div>
      </div>
    `,
  }),
};

export const EmailRecipients: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
      Mail,
    },
    setup() {
      const recipients = ref(['john@example.com', 'sarah@company.com']);

      const isValidEmail = (email: string) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      };

      return { args, recipients, isValidEmail, Mail };
    },
    template: `
      <div class="w-96 space-y-3">
        <Label for="email-recipients" class="flex items-center gap-2">
          <Mail class="h-4 w-4" />
          Email Recipients
        </Label>
        <TagsInput id="email-recipients" v-bind="args" v-model="recipients" class="min-h-10">
          <TagsInputItem 
            v-for="email in recipients" 
            :key="email" 
            :value="email"
            :class="isValidEmail(email) ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'"
          >
            <TagsInputItemText>{{ email }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Enter email addresses..." />
        </TagsInput>
        
        <div class="text-sm text-muted-foreground">
          <div>Recipients: {{ recipients.length }}</div>
          <div v-if="recipients.some(email => !isValidEmail(email))" class="text-red-600 text-xs mt-1">
            ⚠️ Some email addresses appear to be invalid
          </div>
        </div>
      </div>
    `,
  }),
};

export const CategoryFilter: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
      Tag,
    },
    setup() {
      const selectedCategories = ref(['Electronics', 'Books']);
      const availableCategories = [
        'Electronics',
        'Books',
        'Clothing',
        'Home & Garden',
        'Sports',
        'Beauty',
        'Automotive',
        'Health',
      ];

      const addCategory = (category: string) => {
        if (!selectedCategories.value.includes(category)) {
          selectedCategories.value.push(category);
        }
      };

      const getRandomColor = (index: number) => {
        const colors = [
          'bg-purple-100 text-purple-800',
          'bg-orange-100 text-orange-800',
          'bg-pink-100 text-pink-800',
          'bg-indigo-100 text-indigo-800',
          'bg-cyan-100 text-cyan-800',
        ];
        return colors[index % colors.length];
      };

      return { args, selectedCategories, availableCategories, addCategory, getRandomColor, Tag };
    },
    template: `
      <div class="w-96 space-y-4">
        <Label for="categories" class="flex items-center gap-2">
          <Tag class="h-4 w-4" />
          Product Categories
        </Label>
        <TagsInput id="categories" v-bind="args" v-model="selectedCategories" class="min-h-10">
          <TagsInputItem 
            v-for="(category, index) in selectedCategories" 
            :key="category" 
            :value="category"
            :class="getRandomColor(index)"
          >
            <TagsInputItemText>{{ category }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Add category..." />
        </TagsInput>
        
        <div class="space-y-2">
          <div class="text-sm font-medium">Available categories:</div>
          <div class="grid grid-cols-2 gap-2">
            <button
              v-for="category in availableCategories"
              :key="category"
              @click="addCategory(category)"
              :disabled="selectedCategories.includes(category)"
              class="px-3 py-2 text-sm border rounded text-left hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {{ category }}
            </button>
          </div>
        </div>
      </div>
    `,
  }),
};

export const TeamMembers: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
      User,
    },
    setup() {
      const teamMembers = ref(['Alice Johnson', 'Bob Smith', 'Carol Wilson']);
      const suggestions = [
        'David Brown',
        'Emma Davis',
        'Frank Miller',
        'Grace Lee',
        'Henry Taylor',
      ];

      const addMember = (member: string) => {
        if (!teamMembers.value.includes(member)) {
          teamMembers.value.push(member);
        }
      };

      return { args, teamMembers, suggestions, addMember, User };
    },
    template: `
      <div class="w-96 space-y-4">
        <Label for="team-members" class="flex items-center gap-2">
          <User class="h-4 w-4" />
          Assign Team Members
        </Label>
        <TagsInput id="team-members" v-bind="args" v-model="teamMembers" class="min-h-10">
          <TagsInputItem 
            v-for="member in teamMembers" 
            :key="member" 
            :value="member"
            class="bg-emerald-100 text-emerald-800"
          >
            <TagsInputItemText>{{ member }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Add team member..." />
        </TagsInput>
        
        <div class="space-y-2">
          <div class="text-sm font-medium">Suggested members:</div>
          <div class="flex flex-wrap gap-2">
            <button
              v-for="member in suggestions"
              :key="member"
              @click="addMember(member)"
              :disabled="teamMembers.includes(member)"
              class="px-2 py-1 text-xs border rounded hover:bg-accent disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
            >
              <User class="h-3 w-3" />
              {{ member }}
            </button>
          </div>
        </div>
      </div>
    `,
  }),
};

export const WithLimits: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
    },
    setup() {
      const tags = ref(['Vue', 'React']);
      const maxTags = 5;

      return { args, tags, maxTags };
    },
    template: `
      <div class="w-80 space-y-3">
        <Label for="limited-tags">
          Tags (max {{ maxTags }})
        </Label>
        <TagsInput id="limited-tags" v-bind="args" v-model="tags" :max="maxTags">
          <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
            <TagsInputItemText>{{ tag }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput 
            :placeholder="tags.length >= maxTags ? 'Maximum tags reached' : 'Add tags...'"
            :disabled="tags.length >= maxTags"
          />
        </TagsInput>
        
        <div class="flex justify-between text-sm">
          <span class="text-muted-foreground">{{ tags.length }}/{{ maxTags }} tags</span>
          <span 
            :class="tags.length >= maxTags ? 'text-red-600' : 'text-green-600'"
            class="font-medium"
          >
            {{ tags.length >= maxTags ? 'Limit reached' : 'Available' }}
          </span>
        </div>
      </div>
    `,
  }),
};

export const ProjectForm: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Card,
      CardContent,
      CardDescription,
      CardHeader,
      CardTitle,
      Label,
      Button,
    },
    setup() {
      const technologies = ref(['Vue 3', 'TypeScript']);
      const collaborators = ref(['john@team.com']);
      const projectTags = ref(['frontend', 'web-app']);

      const handleSubmit = () => {
        console.log('Project data:', {
          technologies: technologies.value,
          collaborators: collaborators.value,
          tags: projectTags.value,
        });
      };

      return { args, technologies, collaborators, projectTags, handleSubmit };
    },
    template: `
      <Card class="w-96">
        <CardHeader>
          <CardTitle>New Project</CardTitle>
          <CardDescription>Create a new project with team members and technologies</CardDescription>
        </CardHeader>
        <CardContent class="space-y-6">
          <div class="space-y-2">
            <Label for="tech-stack">Technologies</Label>
            <TagsInput id="tech-stack" v-model="technologies">
              <TagsInputItem 
                v-for="tech in technologies" 
                :key="tech" 
                :value="tech"
                class="bg-blue-100 text-blue-800"
              >
                <TagsInputItemText>{{ tech }}</TagsInputItemText>
                <TagsInputItemDelete />
              </TagsInputItem>
              <TagsInputInput placeholder="Add technologies..." />
            </TagsInput>
          </div>
          
          <div class="space-y-2">
            <Label for="collaborators">Collaborators</Label>
            <TagsInput id="collaborators" v-model="collaborators">
              <TagsInputItem 
                v-for="email in collaborators" 
                :key="email" 
                :value="email"
                class="bg-green-100 text-green-800"
              >
                <TagsInputItemText>{{ email }}</TagsInputItemText>
                <TagsInputItemDelete />
              </TagsInputItem>
              <TagsInputInput placeholder="Add email addresses..." />
            </TagsInput>
          </div>
          
          <div class="space-y-2">
            <Label for="project-tags">Project Tags</Label>
            <TagsInput id="project-tags" v-model="projectTags">
              <TagsInputItem 
                v-for="tag in projectTags" 
                :key="tag" 
                :value="tag"
                class="bg-purple-100 text-purple-800"
              >
                <TagsInputItemText>#{{ tag }}</TagsInputItemText>
                <TagsInputItemDelete />
              </TagsInputItem>
              <TagsInputInput placeholder="Add project tags..." />
            </TagsInput>
          </div>
          
          <Button @click="handleSubmit" class="w-full">
            Create Project
          </Button>
        </CardContent>
      </Card>
    `,
  }),
};

export const Disabled: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
    },
    setup() {
      const readOnlyTags = ref(['React', 'TypeScript', 'Node.js']);
      return { args, readOnlyTags };
    },
    template: `
      <div class="w-80 space-y-3">
        <Label for="readonly-tags">Read-only Tags</Label>
        <TagsInput id="readonly-tags" v-bind="args" v-model="readOnlyTags" disabled class="opacity-60">
          <TagsInputItem v-for="tag in readOnlyTags" :key="tag" :value="tag" disabled>
            <TagsInputItemText>{{ tag }}</TagsInputItemText>
          </TagsInputItem>
          <TagsInputInput placeholder="Tags are read-only" disabled />
        </TagsInput>
        
        <div class="text-sm text-muted-foreground">
          This tags input is disabled and cannot be modified.
        </div>
      </div>
    `,
  }),
};

export const CustomDelimiter: Story = {
  render: args => ({
    components: {
      TagsInput,
      TagsInputInput,
      TagsInputItem,
      TagsInputItemDelete,
      TagsInputItemText,
      Label,
    },
    setup() {
      const tags = ref(['apple', 'banana', 'cherry']);
      return { args, tags };
    },
    template: `
      <div class="w-80 space-y-3">
        <Label for="custom-delimiter">Custom Delimiter (semicolon)</Label>
        <TagsInput id="custom-delimiter" v-bind="args" v-model="tags" delimiter=";">
          <TagsInputItem v-for="tag in tags" :key="tag" :value="tag">
            <TagsInputItemText>{{ tag }}</TagsInputItemText>
            <TagsInputItemDelete />
          </TagsInputItem>
          <TagsInputInput placeholder="Separate with semicolon (;)" />
        </TagsInput>
        
        <div class="text-sm text-muted-foreground">
          Type items and press semicolon (;) or Enter to add them as tags.
        </div>
      </div>
    `,
  }),
};
