import { Meta, StoryObj, moduleMetadata } from '@storybook/angular';
import { AtomCountComponent } from '../../lib/atoms/atom-count.component/atom-count.component';

const meta: Meta<AtomCountComponent> = {
  title: 'Atoms/Count',
  component: AtomCountComponent,
  decorators: [
    moduleMetadata({
      imports: [AtomCountComponent],
    }),
  ],
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
Numeric count atom used in tabs, labels, and summaries.
        `,
      },
    },
  },
  argTypes: {
    count: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<AtomCountComponent>;

export const Default: Story = {
  args: { count: 5 },
};

export const LargeNumber: Story = {
  args: { count: 128 },
};

export const InTabs: Story = {
  render: () => ({
    template: `
      <div style="font-size:14px">
        In Progress <app-atom-count [count]="12"></app-atom-count>
      </div>
    `,
  }),
};
