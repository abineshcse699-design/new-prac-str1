import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { GroupHeaderComponent } from '../../lib/atoms/group-header.component/group-header.component';

const meta: Meta<GroupHeaderComponent> = {
  title: 'Molecules/Group Header',
  component: GroupHeaderComponent,
  decorators: [
    moduleMetadata({
      imports: [GroupHeaderComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Header row for a characteristic group.

### Features
- Displays ID, code, level, title
- Includes delete action
        `,
      },
    },
  },
  argTypes: {
    id: { control: 'number' },
    code: { control: 'text' },
    level: { control: 'text' },
    title: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<GroupHeaderComponent>;

export const Default: Story = {
  args: {
    id: 1,
    code: 'QN',
    level: 'MG/VG',
    title: 'Tree: vigor',
  },
};

export const LongTitle: Story = {
  args: {
    id: 12,
    code: 'QL',
    level: 'VG',
    title: 'Tree: growth habit and branching structure',
  },
};

export const InExpansionHeader: Story = {
  render: () => ({
    template: `
      <div style="border: 1px solid #e0e0e0; padding: 8px;">
        <app-group-header
          [id]="3"
          code="QA"
          level="VG"
          title="Leaf: size">
        </app-group-header>
      </div>
    `,
  }),
};
